// SPDX-License-Identifier: MIT
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(__dirname, '..', '..')
const corpusPath = resolve(__dirname, 'corpus.json')
const snapshotsDir = resolve(__dirname, 'snapshots')
const distChromeDir = resolve(repoRoot, 'dist', 'chrome')
const fingerprintsDir = resolve(repoRoot, 'packages', 'fingerprints', 'data')

const SENSITIVE_HEADERS = new Set(['authorization', 'cookie', 'set-cookie', 'proxy-authorization'])
const MAX_SNAPSHOT_HTML_CHARS = 80_000
const MAX_SNAPSHOT_CSS_CHARS = 40_000
const MAX_SNAPSHOT_URLS = 2_500

const TOKEN_REDACT_PATTERNS = [
  [/\b[ps]k\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, 'REDACTED_TOKEN'],
  [/\b[srp]k_(?:live|test)_[A-Za-z0-9]{16,}/g, 'REDACTED_KEY'],
  [/\bAIza[0-9A-Za-z_-]{35}\b/g, 'REDACTED_KEY'],
  [/\bAKIA[0-9A-Z]{16}\b/g, 'REDACTED_KEY'],
  [/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/g, 'REDACTED_TOKEN'],
  [/\bgithub_pat_[A-Za-z0-9_]{20,}\b/g, 'REDACTED_TOKEN'],
  [/\bxox[baprs]-[0-9A-Za-z-]{10,}\b/g, 'REDACTED_TOKEN'],
  [/\bSG\.[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{16,}\b/g, 'REDACTED_KEY'],
  [/\bphc_[A-Za-z0-9]{20,}\b/g, 'REDACTED_TOKEN'],
  [/\bwg_[0-9a-f]{24,}\b/gi, 'REDACTED_KEY'],
  [/\beyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}/g, 'REDACTED_JWT'],
  [/([?&](?:access_token|api_key|apikey|token|secret)=)([^&"'\s\\]{12,})/gi, '$1REDACTED'],
]

function redactSnapshotTokens(text) {
  let out = text
  for (const [re, replacement] of TOKEN_REDACT_PATTERNS) {
    out = out.replace(re, replacement)
  }
  return out
}

const INFRA_CATEGORIES = new Set([
  'web-servers',
  'hosting',
  'cdn',
  'reverse-proxies',
  'caching',
  'load-balancers',
])

function parseCliArgs(argv) {
  const opts = {
    concurrency: 4,
    limit: 0,
    filter: '',
    saveSnapshots: false,
    out: resolve(__dirname, 'last-report.json'),
    t1Ms: 3_000,
    t2Ms: 20_000,
    timeoutMs: 25_000,
  }
  for (const arg of argv) {
    if (arg === '--save-snapshots') opts.saveSnapshots = true
    else if (arg.startsWith('--concurrency='))
      opts.concurrency = Math.max(1, Number(arg.split('=')[1]) || 4)
    else if (arg.startsWith('--limit=')) opts.limit = Math.max(0, Number(arg.split('=')[1]) || 0)
    else if (arg.startsWith('--filter=')) opts.filter = arg.slice('--filter='.length).toLowerCase()
    else if (arg.startsWith('--out=')) opts.out = resolve(repoRoot, arg.slice('--out='.length))
    else if (arg.startsWith('--corpus='))
      opts.corpusPath = resolve(repoRoot, arg.slice('--corpus='.length))
    else if (arg.startsWith('--t1=')) opts.t1Ms = Math.max(500, Number(arg.split('=')[1]) || 3_000)
    else if (arg.startsWith('--t2='))
      opts.t2Ms = Math.max(2_000, Number(arg.split('=')[1]) || 20_000)
  }
  return opts
}

function loadFingerprintCatalog() {
  const files = readdirSync(fingerprintsDir)
    .filter((f) => f.endsWith('.json'))
    .sort()
  const techToCategories = new Map()
  const jsPathSet = new Set()
  const domSelectorSet = new Set()
  const domRules = {}

  for (const file of files) {
    const parsed = JSON.parse(readFileSync(join(fingerprintsDir, file), 'utf8'))
    for (const tech of parsed.technologies) {
      techToCategories.set(tech.name, tech.categories)
      if (tech.js) {
        for (const p of Object.keys(tech.js)) jsPathSet.add(p)
      }
      if (tech.dom) {
        if (typeof tech.dom === 'string') {
          domSelectorSet.add(tech.dom)
        } else if (Array.isArray(tech.dom)) {
          for (const sel of tech.dom) domSelectorSet.add(sel)
        } else if (typeof tech.dom === 'object') {
          for (const [sel, rule] of Object.entries(tech.dom)) {
            domSelectorSet.add(sel)
            const entry = domRules[sel] ?? { attributes: [], properties: [] }
            for (const attr of Object.keys(rule.attributes ?? {})) {
              if (!entry.attributes.includes(attr)) entry.attributes.push(attr)
            }
            for (const prop of Object.keys(rule.properties ?? {})) {
              if (!entry.properties.includes(prop)) entry.properties.push(prop)
            }
            domRules[sel] = entry
          }
        }
      }
    }
  }

  return {
    techToCategories,
    jsPaths: [...jsPathSet],
    domSelectors: [...domSelectorSet],
    domRules,
  }
}

async function loadPlaywright() {
  const envMod = process.env.PLAYWRIGHT_MODULE
  if (envMod) {
    const modUrl = envMod.startsWith('file://') ? envMod : pathToFileURL(envMod).href
    return await import(modUrl)
  }
  for (const pkg of ['playwright', 'playwright-core']) {
    try {
      return await import(pkg)
    } catch {
      // Try next candidate
    }
  }
  throw new Error(
    'Playwright is not installed. Install playwright/playwright-core or set PLAYWRIGHT_MODULE=/path/to/playwright-core/index.mjs.',
  )
}

function parseSetCookieName(rawValue, target) {
  if (!rawValue) return
  const firstSegment = rawValue.split(';')[0] ?? ''
  const eqIdx = firstSegment.indexOf('=')
  const name = (eqIdx >= 0 ? firstSegment.slice(0, eqIdx) : firstSegment).trim()
  if (name) target[name] = ''
}

function compactHtml(rawHtml) {
  if (typeof rawHtml !== 'string' || !rawHtml) return ''
  let html = rawHtml
    .replace(/<svg\b([^>]*)>[\s\S]*?<\/svg>/gi, '<svg$1></svg>')
    .replace(/data:[a-z0-9.+-]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]{80,}/gi, 'data:base64,REDACTED')
  if (html.length <= MAX_SNAPSHOT_HTML_CHARS) return html
  const headEnd = html.search(/<\/head>/i)
  if (headEnd > 0 && headEnd < MAX_SNAPSHOT_HTML_CHARS * 0.6) {
    const head = html.slice(0, headEnd + 7)
    const remaining = MAX_SNAPSHOT_HTML_CHARS - head.length - 32
    const rest = html.slice(headEnd + 7)
    const frontLen = Math.floor(remaining * 0.6)
    const tailLen = remaining - frontLen
    return `${head}${rest.slice(0, frontLen)}\n<!-- truncated -->\n${rest.slice(-tailLen)}`
  }
  const half = Math.floor((MAX_SNAPSHOT_HTML_CHARS - 32) / 2)
  return `${html.slice(0, half)}\n<!-- truncated -->\n${html.slice(-half)}`
}

function compactCss(rawCss) {
  if (!Array.isArray(rawCss)) return []
  const out = []
  let total = 0
  const customProps = new Set()
  for (const chunk of rawCss) {
    if (typeof chunk !== 'string' || !chunk) continue
    const cleaned = chunk.replace(
      /data:[a-z0-9.+-]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]{80,}/gi,
      'data:base64,REDACTED',
    )
    const propMatches = cleaned.match(
      /--(?:tw|bs|bulma|chakra|mantine|sl|v|p|ant|el|wp|fallback|color-base)-[a-z0-9-]+\s*:[^;{}]{0,40}/gi,
    )
    if (propMatches) {
      for (const m of propMatches) {
        if (customProps.size < 80) customProps.add(m)
      }
    }
    if (total < MAX_SNAPSHOT_CSS_CHARS) {
      if (total + cleaned.length > MAX_SNAPSHOT_CSS_CHARS) {
        const rem = MAX_SNAPSHOT_CSS_CHARS - total
        if (rem > 200) out.push(cleaned.slice(0, rem))
        total = MAX_SNAPSHOT_CSS_CHARS
      } else {
        out.push(cleaned)
        total += cleaned.length
      }
    }
  }
  if (customProps.size > 0) {
    out.push(`:root{${[...customProps].join(';')}}`)
  }
  return out
}

function dedupeUrls(urls) {
  const seen = new Set()
  const out = []
  for (const u of urls) {
    if (typeof u !== 'string' || !u || u.startsWith('data:') || u.startsWith('blob:')) continue
    const trimmed = u.length > 500 ? u.slice(0, 500) : u
    if (seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push(trimmed)
    if (out.length >= MAX_SNAPSHOT_URLS) break
  }
  return out
}

function extractHosts(urls) {
  const hosts = new Set()
  for (const u of urls) {
    try {
      hosts.add(new URL(u).hostname.toLowerCase())
    } catch {
      // Ignore invalid URL
    }
  }
  return [...hosts].sort()
}

function isBlockedPage(status, title, html, headers = {}) {
  if (status === 403 || status === 429 || status === 503) return `HTTP ${status}`
  if (
    (headers['www-authenticate'] ?? []).some((v) => /PrivateToken\s+challenge=/i.test(v)) ||
    /^client challenge$/i.test((title ?? '').trim())
  ) {
    return `Bot/CAPTCHA challenge ("${title ?? 'Client Challenge'}")`
  }
  const combined = `${title ?? ''} ${(html ?? '').slice(0, 4000)}`
  if (
    /just a moment\.\.\.|attention required!\s*\|\s*cloudflare|verify you are human|access denied|cf-challenge|challenges\.cloudflare\.com\/turnstile/i.test(
      combined,
    ) &&
    (title === 'Just a moment...' ||
      title === 'Attention Required! | Cloudflare' ||
      title === 'Access Denied' ||
      (html ?? '').length < 25_000)
  ) {
    return `Bot/CAPTCHA challenge ("${title ?? 'unknown'}")`
  }
  return null
}

async function withTimeout(promise, ms, label) {
  let timer
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = globalThis.setTimeout(() => reject(new Error(`Timeout (${ms}ms) in ${label}`)), ms)
      }),
    ])
  } finally {
    if (timer !== undefined) globalThis.clearTimeout(timer)
  }
}

async function scanSite({ context, extPage, site, catalog, opts }) {
  const page = await context.newPage()

  const mainHeaders = {}
  const sameOriginSubHeaders = {}
  const subFrameUrls = []
  const subFrameHeaders = []
  const capturedCookies = {}
  const allRequests = []
  const allScripts = []
  const allStylesheets = []
  let mainStatus = 0
  let finalMainOrigin = ''

  const responseHandler = async (response) => {
    try {
      const req = response.request()
      const rtype = req.resourceType()
      const rurl = response.url()
      if (!rurl.startsWith('http://') && !rurl.startsWith('https://')) return

      allRequests.push(rurl)
      if (rtype === 'script') allScripts.push(rurl)
      else if (rtype === 'stylesheet') allStylesheets.push(rurl)
      else if (rtype === 'document' && req.frame() !== page.mainFrame()) {
        subFrameUrls.push(rurl)
      }

      if (rtype === 'document' && req.frame() === page.mainFrame()) {
        const status = response.status()
        if (status >= 200 && status < 400) {
          mainStatus = status
          try {
            finalMainOrigin = new URL(rurl).origin
          } catch {
            // Ignore
          }
          const headersArr = await response.headersArray().catch(() => [])
          for (const key of Object.keys(mainHeaders)) delete mainHeaders[key]
          for (const { name, value } of headersArr) {
            const lower = name.toLowerCase()
            if (lower === 'set-cookie') {
              parseSetCookieName(value, capturedCookies)
            } else if (!SENSITIVE_HEADERS.has(lower)) {
              mainHeaders[lower] = [...(mainHeaders[lower] ?? []), value]
            }
          }
        } else if (mainStatus === 0) {
          mainStatus = status
        }
      } else if (rtype === 'document' && req.frame() !== page.mainFrame()) {
        const headersArr = await response.headersArray().catch(() => [])
        const safeSub = {}
        for (const { name, value } of headersArr) {
          const lower = name.toLowerCase()
          if (
            lower === 'content-security-policy' ||
            lower === 'server' ||
            lower === 'x-powered-by' ||
            lower === 'via'
          ) {
            safeSub[lower] = [...(safeSub[lower] ?? []), value]
          }
        }
        if (Object.keys(safeSub).length > 0 && subFrameHeaders.length < 30) {
          subFrameHeaders.push({ url: rurl.slice(0, 240), headers: safeSub })
        }
      } else if (
        finalMainOrigin &&
        (rtype === 'xhr' || rtype === 'fetch') &&
        rurl.startsWith(finalMainOrigin)
      ) {
        const headersArr = await response.headersArray().catch(() => [])
        for (const { name, value } of headersArr) {
          const lower = name.toLowerCase()
          if (lower === 'set-cookie') {
            parseSetCookieName(value, capturedCookies)
          } else if (!SENSITIVE_HEADERS.has(lower)) {
            const existing = sameOriginSubHeaders[lower] ?? []
            if (!existing.includes(value) && existing.length < 8) {
              sameOriginSubHeaders[lower] = [...existing, value]
            }
          }
        }
      }
    } catch {
      // Ignore response inspection errors on aborted requests
    }
  }

  page.on('response', responseHandler)

  let phase = 'init'
  try {
    const navStart = Date.now()
    phase = 'goto'
    await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: opts.timeoutMs })

    const currentUrl = page.url()
    phase = 'resolve-tab'
    const tabId = await extPage.evaluate(
      async ({ exactUrl, requestedUrl }) => {
        const tabs = await chrome.tabs.query({})
        const exact = tabs.find((t) => t.url === exactUrl || t.pendingUrl === exactUrl)
        if (exact?.id !== undefined) return exact.id
        const stripHash = (u) => (u ? u.split('#')[0] : '')
        const byNoHash = tabs.find((t) => stripHash(t.url) === stripHash(exactUrl))
        if (byNoHash?.id !== undefined) return byNoHash.id
        const byReq = tabs.find(
          (t) =>
            stripHash(t.url) === stripHash(requestedUrl) ||
            stripHash(t.pendingUrl) === stripHash(requestedUrl),
        )
        return byReq?.id ?? null
      },
      { exactUrl: currentUrl, requestedUrl: site.url },
    )

    if (typeof tabId !== 'number') {
      throw new Error(`Could not resolve Chrome tabId for ${site.id} (${currentUrl})`)
    }

    // Wait until t1 (default 3s)
    const wait1 = Math.max(0, opts.t1Ms - (Date.now() - navStart))
    if (wait1 > 0) await sleep(wait1)

    phase = 'scan-t1'
    let extensionErrors = []
    const scanT1 = await withTimeout(
      extPage.evaluate(async (id) => {
        return await chrome.runtime.sendMessage({
          type: 'REVERT247_SCAN_TAB',
          tabId: id,
          force: true,
        })
      }, tabId),
      10_000,
      'scan-t1',
    ).catch((err) => {
      extensionErrors.push(err instanceof Error ? err.message : String(err))
      return null
    })

    // Scroll progressively to trigger lazy-loaded widgets, iframes, analytics, and ads
    phase = 'scroll'
    const scrollSteps = 5
    const remainingMs = Math.max(2_000, opts.t2Ms - (Date.now() - navStart))
    const stepDelay = Math.floor(remainingMs / (scrollSteps + 1))
    for (let s = 1; s <= scrollSteps; s++) {
      await sleep(stepDelay)
      await withTimeout(
        page.evaluate(
          ({ step, total }) => {
            const docHeight = Math.max(
              document.body?.scrollHeight ?? 0,
              document.documentElement?.scrollHeight ?? 0,
            )
            window.scrollTo(0, Math.round((docHeight * step) / total))
          },
          { step: s, total: scrollSteps },
        ),
        3_000,
        'scroll',
      ).catch(() => undefined)
    }

    const finalWait = Math.max(0, opts.t2Ms - (Date.now() - navStart))
    if (finalWait > 0) await sleep(finalWait)

    // Check what the extension auto-detected by t=20s BEFORE forcing a popup rescan
    phase = 'get-auto-t2'
    const scanT2Auto = await withTimeout(
      extPage.evaluate(async (id) => {
        return await chrome.runtime.sendMessage({ type: 'REVERT247_GET_TAB_RESULT', tabId: id })
      }, tabId),
      6_000,
      'get-auto-t2',
    ).catch(() => null)

    // Now force a fresh scan at t=20s
    phase = 'scan-t2'
    const scanT2 = await withTimeout(
      extPage.evaluate(async (id) => {
        return await chrome.runtime.sendMessage({
          type: 'REVERT247_SCAN_TAB',
          tabId: id,
          force: true,
        })
      }, tabId),
      10_000,
      'scan-t2',
    ).catch((err) => {
      extensionErrors.push(err instanceof Error ? err.message : String(err))
      return null
    })

    // Collect full ground-truth page signals via content script, falling back to direct page evaluation
    // if the content script failed (for example on a baseline bug such as DOM-clobbered form.action).
    phase = 'collect-signals'
    let contentSignals =
      extensionErrors.length === 0
        ? await withTimeout(
            extPage.evaluate(
              async ({ id, jsPaths, domSelectors, domRules }) => {
                try {
                  return await chrome.tabs.sendMessage(id, {
                    type: 'REVERT247_COLLECT_SIGNALS',
                    jsPaths,
                    domSelectors,
                    domRules,
                  })
                } catch {
                  return null
                }
              },
              {
                id: tabId,
                jsPaths: catalog.jsPaths,
                domSelectors: catalog.domSelectors,
                domRules: catalog.domRules,
              },
            ),
            8_000,
            'collect-signals',
          ).catch(() => null)
        : null

    if (!contentSignals) {
      contentSignals = await withTimeout(
        page.evaluate(
          ({ jsPaths, domSelectors, domRules }) => {
            const meta = {}
            for (const node of document.querySelectorAll(
              'meta[name], meta[property], meta[http-equiv]',
            )) {
              const key = (
                node.getAttribute('name') ||
                node.getAttribute('property') ||
                node.getAttribute('http-equiv') ||
                ''
              )
                .trim()
                .toLowerCase()
              const content = node.getAttribute('content')?.trim()
              if (key && content) meta[key] = [...(meta[key] ?? []), content]
            }
            const cookies = {}
            for (const part of (document.cookie || '').split(';')) {
              const eq = part.indexOf('=')
              const name = (eq > 0 ? part.slice(0, eq) : '').trim()
              if (name) cookies[name] = ''
            }
            const scripts = Array.from(document.querySelectorAll('script[src]'))
              .map((el) => el.getAttribute('src') || '')
              .filter(Boolean)
            const stylesheets = Array.from(
              document.querySelectorAll('link[rel="stylesheet"][href]'),
            )
              .map((el) => el.getAttribute('href') || '')
              .filter(Boolean)
            const dom = []
            for (const selector of domSelectors) {
              try {
                const nodes = Array.from(document.querySelectorAll(selector)).slice(0, 10)
                if (nodes.length === 0) continue
                const q = domRules[selector]
                for (const el of nodes) {
                  const obs = { selector, exists: true }
                  const txt = el.textContent?.trim()
                  if (txt) obs.text = txt.slice(0, 200)
                  if (q?.attributes?.length) {
                    const attrs = {}
                    for (const a of q.attributes) {
                      const v = el.getAttribute(a)
                      if (v !== null) attrs[a] = v.slice(0, 200)
                    }
                    if (Object.keys(attrs).length) obs.attributes = attrs
                  }
                  dom.push(obs)
                }
              } catch {
                // Ignore invalid selector
              }
            }
            const js = {}
            const rootKeys = Object.keys(window)
            const readPath = (path) => {
              let cur = window
              for (const seg of path.split('.')) {
                if (cur == null || (typeof cur !== 'object' && typeof cur !== 'function'))
                  return undefined
                try {
                  cur = cur[seg]
                } catch {
                  return undefined
                }
              }
              if (cur === undefined || cur === null) return undefined
              if (typeof cur === 'string') return cur.slice(0, 64)
              if (typeof cur === 'number' || typeof cur === 'boolean') return cur
              return true
            }
            for (const p of jsPaths) {
              if (p.endsWith('*') && p.length > 1 && !p.includes('.')) {
                const pref = p.slice(0, -1)
                const mk = rootKeys.find((k) => k.startsWith(pref))
                if (mk) {
                  const v = readPath(mk)
                  if (v !== undefined) js[p] = v
                }
              } else {
                const v = readPath(p)
                if (v !== undefined) js[p] = v
              }
            }
            return {
              url: window.location.href,
              title: document.title || '',
              html: document.documentElement?.outerHTML || '',
              cookies,
              scripts,
              stylesheets,
              requests: [],
              meta,
              dom,
              js,
              css: [],
            }
          },
          {
            jsPaths: catalog.jsPaths,
            domSelectors: catalog.domSelectors,
            domRules: catalog.domRules,
          },
        ),
        10_000,
        'fallback-collect',
      ).catch(() => null)
    }

    const finalUrl = page.url()
    const title = await page.title().catch(() => contentSignals?.title ?? '')
    const blockedReason = isBlockedPage(mainStatus, title, contentSignals?.html ?? '', mainHeaders)

    // Merge main-frame headers with distinct same-origin XHR headers (keeping main_frame first)
    const mergedHeaders = {}
    for (const [k, vals] of Object.entries(mainHeaders)) {
      mergedHeaders[k] = [...vals]
    }
    for (const [k, vals] of Object.entries(sameOriginSubHeaders)) {
      const existing = mergedHeaders[k] ?? []
      for (const v of vals) {
        if (!existing.includes(v) && existing.length < 8) existing.push(v)
      }
      mergedHeaders[k] = existing
    }

    // Merge cookie names only (never values)
    const mergedCookies = { ...capturedCookies }
    for (const name of Object.keys(contentSignals?.cookies ?? {})) {
      mergedCookies[name] = ''
    }

    const snapshot = {
      id: site.id,
      requestedUrl: site.url,
      capturedAt: new Date().toISOString(),
      httpStatus: mainStatus,
      totalRequestsObserved: allRequests.length,
      subFrameCount: subFrameUrls.length,
      subFrameHeaders,
      signals: {
        url: finalUrl,
        title: title || contentSignals?.title || '',
        html: compactHtml(contentSignals?.html ?? ''),
        headers: mergedHeaders,
        cookies: mergedCookies,
        scripts: dedupeUrls([...(contentSignals?.scripts ?? []), ...allScripts, ...subFrameUrls]),
        stylesheets: dedupeUrls([...(contentSignals?.stylesheets ?? []), ...allStylesheets]),
        requests: dedupeUrls([...allRequests, ...(contentSignals?.requests ?? [])]),
        meta: contentSignals?.meta ?? {},
        dom: contentSignals?.dom ?? [],
        js: contentSignals?.js ?? {},
        css: compactCss(contentSignals?.css ?? []),
      },
    }

    const extractNames = (payload) =>
      (payload?.result?.technologies ?? []).map((t) => ({
        name: t.name,
        version: t.version,
        confidence: t.confidence,
        categories: t.categories,
      }))

    return {
      id: site.id,
      url: site.url,
      finalUrl,
      httpStatus: mainStatus,
      blockedReason,
      error: null,
      extensionErrors,
      totalRequestsObserved: allRequests.length,
      subFrameCount: subFrameUrls.length,
      t3s: extractNames(scanT1),
      t20sAuto: extractNames(scanT2Auto),
      t20s: extractNames(scanT2),
      snapshot,
    }
  } catch (err) {
    return {
      id: site.id,
      url: site.url,
      finalUrl: site.url,
      httpStatus: mainStatus,
      blockedReason: null,
      error: `[${phase}] ${err instanceof Error ? err.message : String(err)}`,
      extensionErrors: [],
      totalRequestsObserved: allRequests.length,
      subFrameCount: subFrameUrls.length,
      t3s: [],
      t20sAuto: [],
      t20s: [],
      snapshot: null,
    }
  } finally {
    page.off('response', responseHandler)
    await page.close().catch(() => undefined)
  }
}

function computeMetrics(corpusSites, siteResults, techToCategories, modeKey) {
  const byId = new Map(siteResults.map((r) => [r.id, r]))
  let expectedTotal = 0
  let expectedFound = 0
  let detectedTotal = 0
  let confirmedDetected = 0
  let forbiddenHits = 0
  let unverifiedExtra = 0

  const perCategory = new Map()
  const ensureCat = (cat) => {
    if (!perCategory.has(cat)) {
      perCategory.set(cat, {
        expectedTotal: 0,
        expectedFound: 0,
        detectedTotal: 0,
        confirmedDetected: 0,
        forbiddenHits: 0,
      })
    }
    return perCategory.get(cat)
  }

  const misses = []
  const extras = []
  const forbiddenMatches = []

  for (const site of corpusSites) {
    const res = byId.get(site.id)
    if (!res || res.error || res.blockedReason) continue

    const detectedList = res[modeKey] ?? []
    const detectedNames = new Set(detectedList.map((t) => t.name))
    const expectedSet = new Set(site.expected ?? [])
    const knownExtraSet = new Set(site.knownExtra ?? [])
    const forbiddenSet = new Set(site.forbidden ?? [])

    for (const exp of expectedSet) {
      expectedTotal++
      const hit = detectedNames.has(exp)
      if (hit) expectedFound++
      const cats = techToCategories.get(exp) ?? ['miscellaneous']
      for (const cat of cats) {
        const stat = ensureCat(cat)
        stat.expectedTotal++
        if (hit) stat.expectedFound++
      }
      if (!hit) {
        const sig = res.snapshot?.signals
        misses.push({
          siteId: site.id,
          url: res.finalUrl,
          tech: exp,
          categories: cats,
          observedHeaders: sig ? Object.keys(sig.headers ?? {}).sort() : [],
          serverHeader: sig?.headers?.server ?? [],
          viaHeader: sig?.headers?.via ?? [],
          xPoweredBy: sig?.headers?.['x-powered-by'] ?? [],
          cookieNames: sig
            ? Object.keys(sig.cookies ?? {})
                .sort()
                .slice(0, 15)
            : [],
          scriptHosts: sig ? extractHosts(sig.scripts ?? []).slice(0, 15) : [],
          requestCount: res.totalRequestsObserved,
        })
      }
    }

    for (const det of detectedList) {
      detectedTotal++
      const isExpected = expectedSet.has(det.name)
      const isKnownExtra = knownExtraSet.has(det.name)
      const isForbidden = forbiddenSet.has(det.name)
      const cats = det.categories ?? techToCategories.get(det.name) ?? ['miscellaneous']

      if (isExpected || isKnownExtra) {
        confirmedDetected++
      } else if (isForbidden) {
        forbiddenHits++
        forbiddenMatches.push({ siteId: site.id, tech: det.name, categories: cats })
      } else {
        unverifiedExtra++
        extras.push({ siteId: site.id, tech: det.name, categories: cats })
      }

      for (const cat of cats) {
        const stat = ensureCat(cat)
        stat.detectedTotal++
        if (isExpected || isKnownExtra) stat.confirmedDetected++
        if (isForbidden) stat.forbiddenHits++
      }
    }
  }

  const recall = expectedTotal > 0 ? (expectedFound / expectedTotal) * 100 : 0
  const precisionStrict = detectedTotal > 0 ? (confirmedDetected / detectedTotal) * 100 : 100
  const precisionNonForbidden =
    detectedTotal > 0 ? ((detectedTotal - forbiddenHits) / detectedTotal) * 100 : 100

  let infraExp = 0
  let infraFound = 0
  for (const cat of INFRA_CATEGORIES) {
    const st = perCategory.get(cat)
    if (st) {
      infraExp += st.expectedTotal
      infraFound += st.expectedFound
    }
  }
  const infraRecall = infraExp > 0 ? (infraFound / infraExp) * 100 : 0

  return {
    mode: modeKey,
    expectedTotal,
    expectedFound,
    recallPct: Number(recall.toFixed(2)),
    infraExpectedTotal: infraExp,
    infraExpectedFound: infraFound,
    infraRecallPct: Number(infraRecall.toFixed(2)),
    detectedTotal,
    confirmedDetected,
    forbiddenHits,
    unverifiedExtra,
    precisionStrictPct: Number(precisionStrict.toFixed(2)),
    precisionNonForbiddenPct: Number(precisionNonForbidden.toFixed(2)),
    perCategory: Object.fromEntries(
      [...perCategory.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([cat, st]) => [
          cat,
          {
            ...st,
            recallPct:
              st.expectedTotal > 0
                ? Number(((st.expectedFound / st.expectedTotal) * 100).toFixed(1))
                : null,
            precisionStrictPct:
              st.detectedTotal > 0
                ? Number(((st.confirmedDetected / st.detectedTotal) * 100).toFixed(1))
                : null,
          },
        ]),
    ),
    misses,
    forbiddenMatches,
    unverifiedExtrasCount: extras.length,
  }
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2))
  if (!existsSync(distChromeDir)) {
    throw new Error(`Missing built extension at ${distChromeDir}. Run "pnpm build:chrome" first.`)
  }

  const corpus = JSON.parse(readFileSync(opts.corpusPath ?? corpusPath, 'utf8'))
  let sites = corpus.sites
  if (opts.filter) {
    sites = sites.filter(
      (s) => s.id.toLowerCase().includes(opts.filter) || s.url.toLowerCase().includes(opts.filter),
    )
  }
  if (opts.limit > 0) {
    sites = sites.slice(0, opts.limit)
  }

  const catalog = loadFingerprintCatalog()
  const { chromium } = await loadPlaywright()
  const profileDir = mkdtempSync(join(tmpdir(), 'revert247-accuracy-'))

  console.log(
    `Starting live accuracy run: ${sites.length} sites, concurrency=${opts.concurrency}, t1=${opts.t1Ms}ms, t2=${opts.t2Ms}ms`,
  )

  let context
  try {
    const executablePath = process.env.CHROMIUM_EXECUTABLE_PATH || undefined
    context = await chromium.launchPersistentContext(profileDir, {
      headless: false,
      ...(executablePath ? { executablePath } : {}),
      viewport: { width: 1280, height: 800 },
      args: [
        `--disable-extensions-except=${distChromeDir}`,
        `--load-extension=${distChromeDir}`,
        '--window-position=-2400,0',
        '--no-first-run',
        '--disable-default-apps',
      ],
    })

    let sw = context.serviceWorkers()[0]
    if (!sw) {
      sw = await context.waitForEvent('serviceworker', { timeout: 15_000 })
    }
    const extId = new URL(sw.url()).host
    const extPage = await context.newPage()
    await extPage.goto(`chrome-extension://${extId}/index.html#/privacy`, {
      waitUntil: 'domcontentloaded',
    })

    const results = new Array(sites.length)
    let cursor = 0
    let doneCount = 0

    const worker = async () => {
      while (true) {
        const idx = cursor++
        if (idx >= sites.length) break
        const site = sites[idx]
        const res = await scanSite({ context, extPage, site, catalog, opts })
        results[idx] = res
        doneCount++

        if (opts.saveSnapshots && res.snapshot && !res.error && !res.blockedReason) {
          mkdirSync(snapshotsDir, { recursive: true })
          writeFileSync(
            join(snapshotsDir, `${site.id}.json`),
            redactSnapshotTokens(`${JSON.stringify(res.snapshot, null, 2)}\n`),
          )
        }

        const extErrTag = res.extensionErrors?.length
          ? `, extErr=${res.extensionErrors.length}`
          : ''
        const statusTag = res.error
          ? `ERROR: ${res.error.slice(0, 80)}`
          : res.blockedReason
            ? `BLOCKED: ${res.blockedReason}`
            : `ok (reqs=${res.totalRequestsObserved}, t3=${res.t3s.length}, auto20=${res.t20sAuto.length}, t20=${res.t20s.length}${extErrTag})`
        console.log(`[${doneCount}/${sites.length}] ${site.id} -> ${statusTag}`)
      }
    }

    await Promise.all(
      Array.from({ length: Math.min(opts.concurrency, sites.length) }, () => worker()),
    )

    const validCount = results.filter((r) => !r.error && !r.blockedReason).length
    const blocked = results
      .filter((r) => r.blockedReason)
      .map((r) => ({ id: r.id, reason: r.blockedReason }))
    const errored = results.filter((r) => r.error).map((r) => ({ id: r.id, error: r.error }))

    const metricsT3 = computeMetrics(sites, results, catalog.techToCategories, 't3s')
    const metricsT20Auto = computeMetrics(sites, results, catalog.techToCategories, 't20sAuto')
    const metricsT20 = computeMetrics(sites, results, catalog.techToCategories, 't20s')

    const report = {
      generatedAt: new Date().toISOString(),
      corpusSize: sites.length,
      validSites: validCount,
      blockedSites: blocked,
      erroredSites: errored,
      summary: {
        t3s: {
          recallPct: metricsT3.recallPct,
          infraRecallPct: metricsT3.infraRecallPct,
          precisionStrictPct: metricsT3.precisionStrictPct,
          forbiddenHits: metricsT3.forbiddenHits,
        },
        t20sAuto: {
          recallPct: metricsT20Auto.recallPct,
          infraRecallPct: metricsT20Auto.infraRecallPct,
          precisionStrictPct: metricsT20Auto.precisionStrictPct,
          forbiddenHits: metricsT20Auto.forbiddenHits,
        },
        t20s: {
          recallPct: metricsT20.recallPct,
          infraRecallPct: metricsT20.infraRecallPct,
          precisionStrictPct: metricsT20.precisionStrictPct,
          forbiddenHits: metricsT20.forbiddenHits,
        },
      },
      metrics: { t3s: metricsT3, t20sAuto: metricsT20Auto, t20s: metricsT20 },
      sites: results.map((r) => ({
        id: r.id,
        url: r.url,
        finalUrl: r.finalUrl,
        httpStatus: r.httpStatus,
        blockedReason: r.blockedReason,
        error: r.error,
        extensionErrors: r.extensionErrors ?? [],
        totalRequestsObserved: r.totalRequestsObserved,
        subFrameCount: r.subFrameCount,
        t3s: r.t3s.map((t) => t.name),
        t20sAuto: r.t20sAuto.map((t) => t.name),
        t20s: r.t20s.map((t) => t.name),
      })),
    }

    mkdirSync(dirname(opts.out), { recursive: true })
    writeFileSync(opts.out, `${JSON.stringify(report, null, 2)}\n`)

    console.log('\n=== Accuracy Summary ===')
    console.log(
      `Valid sites: ${validCount}/${sites.length} (blocked: ${blocked.length}, errors: ${errored.length})`,
    )
    console.log(
      `t=3s      : recall=${metricsT3.recallPct}% (${metricsT3.expectedFound}/${metricsT3.expectedTotal}), infra=${metricsT3.infraRecallPct}%, strict-precision=${metricsT3.precisionStrictPct}%, forbidden=${metricsT3.forbiddenHits}`,
    )
    console.log(
      `t=20s auto: recall=${metricsT20Auto.recallPct}% (${metricsT20Auto.expectedFound}/${metricsT20Auto.expectedTotal}), infra=${metricsT20Auto.infraRecallPct}%, strict-precision=${metricsT20Auto.precisionStrictPct}%, forbidden=${metricsT20Auto.forbiddenHits}`,
    )
    console.log(
      `t=20s scan: recall=${metricsT20.recallPct}% (${metricsT20.expectedFound}/${metricsT20.expectedTotal}), infra=${metricsT20.infraRecallPct}%, strict-precision=${metricsT20.precisionStrictPct}%, forbidden=${metricsT20.forbiddenHits}`,
    )
    console.log(`\nMisses at t=20s (${metricsT20.misses.length}):`)
    for (const m of metricsT20.misses) {
      console.log(
        `  - [${m.siteId}] ${m.tech} (${m.categories.join(', ')}) | server=${JSON.stringify(m.serverHeader)} | via=${JSON.stringify(m.viaHeader)} | reqs=${m.requestCount}`,
      )
    }
    if (metricsT20.forbiddenMatches.length > 0) {
      console.log(`\nForbidden false positives (${metricsT20.forbiddenMatches.length}):`)
      for (const f of metricsT20.forbiddenMatches) {
        console.log(`  - [${f.siteId}] ${f.tech}`)
      }
    }
    console.log(`\nReport written to ${opts.out}`)
  } finally {
    await context?.close().catch(() => undefined)
    rmSync(profileDir, { recursive: true, force: true })
  }
}

await main()
