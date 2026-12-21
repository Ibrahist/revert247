// SPDX-License-Identifier: MIT
import type { TechnologyFingerprint } from '@revert247/fingerprints'

/**
 * Maximum deduplicated URL entries stored per resource bucket (`requests`, `scripts`, `stylesheets`).
 * Memory bound: 2,000 entries * <= 512 chars/URL ~= 1 MB worst-case per bucket in memory;
 * persisted session buffers further cap each stored URL to 300 chars.
 */
export const MAX_BUFFERED_URLS = 2_000
export const MAX_STORED_URL_CHARS = 512
export const MAX_PERSISTED_URL_CHARS = 300

const DOMAIN_TOKEN_RE = /(?:^|[^a-z0-9-])([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?=$|[^a-z0-9-])/gi
const KNOWN_TLDS = new Set([
  'com',
  'net',
  'org',
  'io',
  'dev',
  'app',
  'co',
  'ai',
  'gg',
  'tv',
  'me',
  'to',
  'uk',
  'de',
  'fr',
  'jp',
  'au',
  'ca',
  'nl',
  'se',
  'ch',
  'es',
  'it',
  'eu',
  'cloud',
  'page',
  'chat',
  'shop',
  'site',
  'tech',
  'info',
  'biz',
  'xyz',
  'so',
  'sh',
  'ly',
  'ms',
  'pro',
  'run',
  'one',
  'ink',
  'pub',
  'cdn',
])

const setKeyIndexes = new WeakMap<Set<string>, Map<string, string>>()

function getKeyIndex(target: Set<string>): Map<string, string> {
  let index = setKeyIndexes.get(target)
  if (!index) {
    index = new Map<string, string>()
    for (const existing of target) {
      index.set(urlDedupeKey(existing), existing)
    }
    setKeyIndexes.set(target, index)
  }
  return index
}

export function extractHostname(rawUrl: string): string | null {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase()
    return host || null
  } catch {
    return null
  }
}

/**
 * Computes a deduplication key from `origin + pathname` (dropping hashes and noisy query params)
 * while preserving key product/font differentiators (`?id=<prefix>`, `?family=<name>`) so
 * multi-product endpoints such as `googletagmanager.com/gtag/js?id=G-...` vs `?id=AW-...`
 * and `fonts.googleapis.com/css2?family=...` do not overwrite each other.
 */
export function urlDedupeKey(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl)
    const base = `${parsed.origin}${parsed.pathname}`
    const id = parsed.searchParams.get('id')
    if (id) {
      const prefix = id.split('-')[0] ?? id.slice(0, 8)
      return `${base}?id=${prefix}`
    }
    const family = parsed.searchParams.get('family')
    if (family) {
      return `${base}?family=${family.slice(0, 40)}`
    }
    return base
  } catch {
    const noHash = rawUrl.split('#')[0] ?? rawUrl
    return noHash.split('?')[0] ?? noHash
  }
}

function sanitizeStoredUrl(rawUrl: string, maxChars = MAX_STORED_URL_CHARS): string {
  const noHash = rawUrl.split('#')[0] ?? rawUrl
  return noHash.length > maxChars ? noHash.slice(0, maxChars) : noHash
}

/**
 * Extracts a precompiled lookup set of hostnames and domain suffixes referenced in
 * fingerprint `scripts` and `url` regex patterns.
 */
export function buildFingerprintHostSet(
  fingerprints: readonly TechnologyFingerprint[],
): Set<string> {
  const hosts = new Set<string>()
  const collectFromPattern = (raw: string) => {
    const pattern = (raw.split('\\;')[0] ?? '').replace(/\\\./g, '.')
    DOMAIN_TOKEN_RE.lastIndex = 0
    let match: RegExpExecArray | null
    while ((match = DOMAIN_TOKEN_RE.exec(pattern)) !== null) {
      const token = (match[1] ?? '').toLowerCase().replace(/^\.+|\.+$/g, '')
      const labels = token.split('.')
      if (labels.length < 2) continue
      const tld = labels[labels.length - 1] ?? ''
      if (!KNOWN_TLDS.has(tld)) continue
      // Skip common file extensions that look like domains (e.g., jquery.min.js, app.css)
      if (labels.some((l) => l.length === 0)) continue
      hosts.add(token)
    }
  }

  for (const tech of fingerprints) {
    const scripts = Array.isArray(tech.scripts) ? tech.scripts : tech.scripts ? [tech.scripts] : []
    for (const pattern of scripts) collectFromPattern(pattern)
    const urls = Array.isArray(tech.url) ? tech.url : tech.url ? [tech.url] : []
    for (const pattern of urls) collectFromPattern(pattern)
  }

  return hosts
}

/**
 * Checks whether a hostname matches any exact host or domain suffix in `hostSet` in O(labels).
 */
export function isFingerprintHost(hostname: string, hostSet: ReadonlySet<string>): boolean {
  if (!hostname || hostSet.size === 0) return false
  const lower = hostname.toLowerCase()
  if (hostSet.has(lower)) return true
  let dot = lower.indexOf('.')
  while (dot !== -1) {
    const suffix = lower.slice(dot + 1)
    if (hostSet.has(suffix)) return true
    dot = lower.indexOf('.', dot + 1)
  }
  return false
}

/**
 * Adds a URL to a bounded Set using `origin + pathname` deduplication before counting.
 * When at `limit`, incoming URLs whose host matches `priorityHosts` evict the first
 * non-priority entry so fingerprint-relevant hosts are never dropped on busy pages.
 */
export function addPrioritizedUrl(
  target: Set<string>,
  rawUrl: string,
  limit = MAX_BUFFERED_URLS,
  priorityHosts?: ReadonlySet<string>,
): boolean {
  if (!rawUrl || (!rawUrl.startsWith('http://') && !rawUrl.startsWith('https://'))) {
    return false
  }
  const index = getKeyIndex(target)
  const key = urlDedupeKey(rawUrl)
  if (index.has(key)) return false

  const stored = sanitizeStoredUrl(rawUrl)
  if (target.size < limit) {
    target.add(stored)
    index.set(key, stored)
    return true
  }

  if (!priorityHosts || priorityHosts.size === 0) return false
  const incomingHost = extractHostname(stored)
  if (!incomingHost || !isFingerprintHost(incomingHost, priorityHosts)) {
    return false
  }

  // Evict the first non-priority entry to make room for this fingerprint-relevant URL
  for (const [existingKey, existingUrl] of index.entries()) {
    const existingHost = extractHostname(existingUrl)
    if (!existingHost || !isFingerprintHost(existingHost, priorityHosts)) {
      target.delete(existingUrl)
      index.delete(existingKey)
      target.add(stored)
      index.set(key, stored)
      return true
    }
  }

  return false
}

function registrableSuffix(hostname: string): string {
  const parts = hostname.toLowerCase().split('.').filter(Boolean)
  if (parts.length <= 2) return parts.join('.')
  return parts.slice(-2).join('.')
}

/**
 * Extracts vendor URLs from a sub-frame's Content-Security-Policy header that share the
 * iframe's registrable domain (plus relative `report-uri` paths resolved against the iframe URL)
 * without polluting detections with unrelated third-party CSP allowlist hosts.
 */
export function extractSubFrameCspUrls(cspValue: string, subFrameUrl: string): string[] {
  if (!cspValue || !subFrameUrl) return []
  const frameHost = extractHostname(subFrameUrl)
  if (!frameHost) return []
  const frameSuffix = registrableSuffix(frameHost)
  const out: string[] = []
  const seen = new Set<string>()

  const pushUrl = (candidate: string) => {
    if (out.length >= 12) return
    const key = urlDedupeKey(candidate)
    if (seen.has(key)) return
    seen.add(key)
    out.push(sanitizeStoredUrl(candidate))
  }

  const absMatches = cspValue.match(/https?:\/\/[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=%-]+/g) ?? []
  for (const raw of absMatches) {
    const cleaned = raw.replace(/[;,]+$/, '')
    const h = extractHostname(cleaned)
    if (h && registrableSuffix(h) === frameSuffix) {
      pushUrl(cleaned)
    }
  }

  const reportMatch = /\breport-uri\s+(\/[^\s;]+)/i.exec(cspValue)
  if (reportMatch?.[1]) {
    try {
      pushUrl(new URL(reportMatch[1], subFrameUrl).href)
    } catch {
      // Ignore malformed report-uri
    }
  }

  return out
}
