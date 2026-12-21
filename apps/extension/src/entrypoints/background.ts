// SPDX-License-Identifier: MIT
import { detectTechnologies, type ScanResult } from '@revert247/detector'
import { FINGERPRINT_CATEGORIES, getFingerprints, type CategoryId } from '@revert247/fingerprints'
import browser from 'webextension-polyfill'
import { runOptInDeepProbes } from '../probes.js'
import type {
  ContentCollectResponse,
  ExtensionMessage,
  ExtensionSettings,
  TabNetworkBuffer,
  TabScanPayload,
} from '../types/messages.js'
import {
  DEFAULT_SETTINGS,
  extractFingerprintQueryLists,
  isHostIgnored,
  isScannableUrl,
  mergeTabSignals,
  parseSetCookieHeader,
} from '../utils/signals.js'
import {
  addPrioritizedUrl,
  buildFingerprintHostSet,
  extractHostname,
  extractSubFrameCspUrls,
  MAX_BUFFERED_URLS,
  MAX_PERSISTED_URL_CHARS,
} from '../utils/urlBuffer.js'

const SAME_ORIGIN_TECH_HEADERS = new Set([
  'server',
  'server-timing',
  'cache-status',
  'akamai-cache-status',
  'via',
  'link',
  'x-powered-by',
  'x-runtime',
  'x-aspnet-version',
  'x-aspnetmvc-version',
  'x-generator',
  'x-served',
  'x-served-by',
  'x-cache',
  'x-cache-hits',
  'x-cache-status',
  'x-timer',
  'x-varnish',
  'x-proxy-cache',
  'x-lsadc-cache',
  'x-turbo-charged-by',
  'x-dc',
  'x-stripe-proxy-response',
  'x-hs-cfworker-meta',
  'x-xf-cache-status',
  'x-application-context',
  'x-arequestid',
  'x-sitespect',
  'x-pingback',
  'x-backside-transport',
  'x-global-transaction-id',
  'x-nodebalancer',
  'x-krakend',
  'x-squid-error',
  'eagleid',
  'alt-svc',
  'strict-transport-security',
  'content-security-policy',
])
const SAME_ORIGIN_TECH_HEADER_PREFIXES = [
  'akamai-',
  'cdn-',
  'cf-',
  'fly-',
  'fastly-',
  'opc-',
  'sg-optimizer-',
  'x-amz-',
  'x-amzn-',
  'x-ms-',
  'x-azure-',
  'x-goog-',
  'x-cloud-',
  'x-do-',
  'x-sg-',
  'x-ovh-',
  'x-hetzner-',
  'x-linode-',
  'x-vultr-',
  'x-scw-',
  'x-upcloud-',
  'x-exoscale-',
  'x-bz-',
  'x-obs-',
  'x-oss-',
  'x-cos-',
  'x-nws-',
  'x-oracle-',
  'x-ibm-',
  'x-iplb-',
  'x-vercel-',
  'x-nf-',
  'x-railway-',
  'x-traefik-',
  'x-haproxy-',
  'x-kong-',
  'x-envoy-',
  'x-pomerium-',
  'x-tyk-',
  'x-metallb-',
  'x-uniform-',
  'x-drupal-',
  'x-wp-',
  'x-kinsta-',
  'x-pantheon-',
  'x-wpe-',
  'x-fastly-',
  'x-nextjs-',
  'x-nuxt-',
  'x-shopify-',
  'x-github-',
  'x-gitlab-',
  'x-render-',
  'x-firebase-',
  'x-hcdn-',
  'x-hs-',
  'x-stripe-',
  'x-litespeed-',
  'x-datadome',
  'x-ghost-',
  'x-wix-',
  'x-magento-',
]

const SENSITIVE_HEADERS = new Set(['authorization', 'cookie', 'set-cookie', 'proxy-authorization'])
const MAX_HEADER_VALUES_PER_NAME = 8

let derivedFingerprintHeaders: { exact: Set<string>; prefixes: string[] } | null = null
let memoizedFingerprintHosts: Set<string> | null = null

function getFingerprintHostSet(): Set<string> {
  if (!memoizedFingerprintHosts) {
    memoizedFingerprintHosts = buildFingerprintHostSet(getFingerprints())
  }
  return memoizedFingerprintHosts
}

function getDerivedFingerprintHeaders(): { exact: Set<string>; prefixes: string[] } {
  if (derivedFingerprintHeaders) return derivedFingerprintHeaders
  const exact = new Set<string>(SAME_ORIGIN_TECH_HEADERS)
  const prefixSet = new Set<string>(SAME_ORIGIN_TECH_HEADER_PREFIXES)
  for (const tech of getFingerprints()) {
    for (const rawKey of Object.keys(tech.headers ?? {})) {
      const key = rawKey.toLowerCase()
      if (!key || SENSITIVE_HEADERS.has(key)) continue
      if (key.endsWith('*') && key.length > 1) {
        prefixSet.add(key.slice(0, -1))
      } else if (key.endsWith('-')) {
        prefixSet.add(key)
      } else {
        exact.add(key)
      }
    }
  }
  derivedFingerprintHeaders = { exact, prefixes: [...prefixSet] }
  return derivedFingerprintHeaders
}

const customHeaderExact = new Set<string>()
let customHeaderPrefixes: string[] = []

function rememberCustomHeaders(settings: ExtensionSettings): void {
  customHeaderExact.clear()
  const prefixes = new Set<string>()
  for (const fp of settings.customFingerprints ?? []) {
    for (const rawKey of Object.keys(fp.headers ?? {})) {
      const key = rawKey.toLowerCase()
      if (!key || SENSITIVE_HEADERS.has(key)) continue
      if (key.endsWith('*') && key.length > 1) prefixes.add(key.slice(0, -1))
      else if (key.endsWith('-')) prefixes.add(key)
      else customHeaderExact.add(key)
    }
  }
  customHeaderPrefixes = [...prefixes]
}

function isSameOriginTechHeader(name: string): boolean {
  if (SENSITIVE_HEADERS.has(name)) return false
  if (customHeaderExact.has(name)) return true
  if (customHeaderPrefixes.some((prefix) => name.startsWith(prefix))) return true
  const { exact, prefixes } = getDerivedFingerprintHeaders()
  if (exact.has(name)) return true
  return prefixes.some((prefix) => name.startsWith(prefix))
}

const POST_V1_CATEGORIES: readonly CategoryId[] = [
  'development',
  'personalization',
  'ab-testing',
  'mobile-frameworks',
  'digital-asset-management',
  'surveys',
  'load-balancers',
  'form-builders',
  'iaas',
  'geolocation',
  'maps',
  'message-boards',
  'livestreaming',
  'segmentation',
  'widgets',
  'photo-galleries',
  'seo',
  'wordpress-themes',
]
const SETTINGS_KEY = 'revert247_settings'
const TAB_BUFFER_PREFIX = 'revert247_tab_buffer_'
const TAB_RESULT_PREFIX = 'revert247_tab_result_'
const AUTO_SCAN_CACHE_TTL_MS = 30_000
/**
 * Bounded automatic rescan schedule per page load: at most 4 refreshes at +1.2 s, +4 s, +10 s,
 * and +25 s after navigation, triggered only when new script/XHR/sub_frame/DOM hosts appear.
 */
const ASYNC_REFRESH_OFFSETS_MS = [1_200, 4_000, 10_000, 25_000] as const
const MIN_ASYNC_REFRESH_DEBOUNCE_MS = 1_200
const MAX_AUTO_RESCANS_PER_LOAD = ASYNC_REFRESH_OFFSETS_MS.length
const WEB_ORIGINS = ['http://*/*', 'https://*/*']

interface TabRefreshState {
  url: string
  navStartedAt: number
  refreshCount: number
  scannedHosts: Set<string>
  timer?: ReturnType<typeof setTimeout>
}

interface SessionStorageArea {
  get(keys?: string | string[] | null): Promise<Record<string, unknown>>
  set(items: Record<string, unknown>): Promise<void>
  remove(keys: string | string[]): Promise<void>
}

interface SerializedTabNetworkBuffer {
  url: string
  headers: Record<string, string[]>
  cookies: Record<string, string>
  requests: string[]
  scripts: string[]
  stylesheets: string[]
  updatedAt: number
}

const tabBuffers = new Map<number, TabNetworkBuffer>()
const tabResults = new Map<number, ScanResult>()
const inFlightScans = new Map<number, Promise<TabScanPayload>>()
const tabRefreshStates = new Map<number, TabRefreshState>()

function cancelTabRefresh(tabId: number): void {
  const state = tabRefreshStates.get(tabId)
  if (!state) return
  if (state.timer !== undefined) {
    clearTimeout(state.timer)
    state.timer = undefined
  }
  tabRefreshStates.delete(tabId)
}

function resetTabRefreshState(tabId: number, url: string): void {
  cancelTabRefresh(tabId)
  if (url) {
    tabRefreshStates.set(tabId, {
      url,
      navStartedAt: Date.now(),
      refreshCount: 0,
      scannedHosts: new Set<string>(),
    })
  }
}

function cancelAllTabRefreshes(): void {
  for (const state of tabRefreshStates.values()) {
    if (state.timer !== undefined) {
      clearTimeout(state.timer)
      state.timer = undefined
    }
  }
  tabRefreshStates.clear()
}

function recordScannedHosts(tabId: number, url: string, urls: Iterable<string>): void {
  let state = tabRefreshStates.get(tabId)
  if (!state || state.url !== url) {
    if (state?.timer !== undefined) clearTimeout(state.timer)
    state = {
      url,
      navStartedAt: Date.now(),
      refreshCount: 0,
      scannedHosts: new Set<string>(),
    }
    tabRefreshStates.set(tabId, state)
  }
  const pageHost = extractHostname(url)
  if (pageHost) state.scannedHosts.add(pageHost)
  for (const item of urls) {
    const host = extractHostname(item)
    if (host) state.scannedHosts.add(host)
  }
}

function getSessionStorage(): SessionStorageArea | null {
  const storage = browser.storage as unknown as
    { session?: Partial<SessionStorageArea> } | undefined
  if (
    typeof storage?.session?.get === 'function' &&
    typeof storage.session.set === 'function' &&
    typeof storage.session.remove === 'function'
  ) {
    return storage.session as SessionStorageArea
  }
  const chromeSession = (
    globalThis as unknown as { chrome?: { storage?: { session?: Partial<SessionStorageArea> } } }
  ).chrome?.storage?.session
  if (
    typeof chromeSession?.get === 'function' &&
    typeof chromeSession.set === 'function' &&
    typeof chromeSession.remove === 'function'
  ) {
    return chromeSession as SessionStorageArea
  }
  return null
}

function bufferStorageKey(tabId: number): string {
  return `${TAB_BUFFER_PREFIX}${tabId}`
}

function resultStorageKey(tabId: number): string {
  return `${TAB_RESULT_PREFIX}${tabId}`
}

function serializeBuffer(buf: TabNetworkBuffer): SerializedTabNetworkBuffer {
  const cookieNamesOnly: Record<string, string> = {}
  for (const name of Object.keys(buf.cookies)) {
    cookieNamesOnly[name] = ''
  }
  const techHeadersOnly: Record<string, string[]> = {}
  for (const [name, values] of Object.entries(buf.headers)) {
    if (isSameOriginTechHeader(name.toLowerCase())) {
      techHeadersOnly[name] = values
    }
  }
  const trimUrl = (u: string) =>
    u.length > MAX_PERSISTED_URL_CHARS ? u.slice(0, MAX_PERSISTED_URL_CHARS) : u
  return {
    url: buf.url,
    headers: techHeadersOnly,
    cookies: cookieNamesOnly,
    requests: [...buf.requests].slice(0, MAX_BUFFERED_URLS).map(trimUrl),
    scripts: [...buf.scripts].slice(0, MAX_BUFFERED_URLS).map(trimUrl),
    stylesheets: [...buf.stylesheets].slice(0, MAX_BUFFERED_URLS).map(trimUrl),
    updatedAt: buf.updatedAt,
  }
}

function deserializeBuffer(raw: unknown): TabNetworkBuffer | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const obj = raw as Partial<SerializedTabNetworkBuffer>
  return {
    url: typeof obj.url === 'string' ? obj.url : '',
    headers: obj.headers && typeof obj.headers === 'object' ? obj.headers : {},
    cookies: obj.cookies && typeof obj.cookies === 'object' ? obj.cookies : {},
    requests: new Set<string>(Array.isArray(obj.requests) ? obj.requests : []),
    scripts: new Set<string>(Array.isArray(obj.scripts) ? obj.scripts : []),
    stylesheets: new Set<string>(Array.isArray(obj.stylesheets) ? obj.stylesheets : []),
    updatedAt: typeof obj.updatedAt === 'number' ? obj.updatedAt : Date.now(),
  }
}

async function persistTabBuffer(tabId: number, buf: TabNetworkBuffer): Promise<void> {
  const session = getSessionStorage()
  if (!session) return
  try {
    await session.set({ [bufferStorageKey(tabId)]: serializeBuffer(buf) })
  } catch {
    // Ignore session storage quota or availability errors
  }
}

async function loadTabBuffer(tabId: number): Promise<TabNetworkBuffer | undefined> {
  const cached = tabBuffers.get(tabId)
  if (cached) return cached
  const session = getSessionStorage()
  if (!session) return undefined
  try {
    const key = bufferStorageKey(tabId)
    const raw = await session.get(key)
    const restored = deserializeBuffer(raw[key])
    if (restored && !tabBuffers.has(tabId)) {
      tabBuffers.set(tabId, restored)
    }
    return tabBuffers.get(tabId) ?? restored
  } catch {
    return undefined
  }
}

async function persistTabResult(tabId: number, result: ScanResult): Promise<void> {
  tabResults.set(tabId, result)
  const session = getSessionStorage()
  if (!session) return
  try {
    await session.set({ [resultStorageKey(tabId)]: result })
  } catch {
    // Ignore session storage quota or availability errors
  }
}

async function loadTabResult(tabId: number): Promise<ScanResult | undefined> {
  const cached = tabResults.get(tabId)
  if (cached) return cached
  const session = getSessionStorage()
  if (!session) return undefined
  try {
    const key = resultStorageKey(tabId)
    const raw = await session.get(key)
    const restored = raw[key] as ScanResult | undefined
    if (restored && typeof restored === 'object' && !tabResults.has(tabId)) {
      tabResults.set(tabId, restored)
    }
    return tabResults.get(tabId) ?? restored
  } catch {
    return undefined
  }
}

async function deleteTabResult(tabId: number): Promise<void> {
  tabResults.delete(tabId)
  const session = getSessionStorage()
  if (!session) return
  try {
    await session.remove(resultStorageKey(tabId))
  } catch {
    // Ignore session storage cleanup errors
  }
}

async function deleteTabState(tabId: number): Promise<void> {
  cancelTabRefresh(tabId)
  tabBuffers.delete(tabId)
  tabResults.delete(tabId)
  const session = getSessionStorage()
  if (!session) return
  try {
    await session.remove([bufferStorageKey(tabId), resultStorageKey(tabId)])
  } catch {
    // Ignore session storage cleanup errors
  }
}

async function clearAllTabBuffers(): Promise<void> {
  tabBuffers.clear()
  const session = getSessionStorage()
  if (!session) return
  try {
    const all = await session.get(null)
    const bufferKeys = Object.keys(all).filter((k) => k.startsWith(TAB_BUFFER_PREFIX))
    if (bufferKeys.length > 0) {
      await session.remove(bufferKeys)
    }
  } catch {
    // Ignore session storage cleanup errors
  }
}

let cachedSettings: ExtensionSettings | null = null

async function loadSettings(): Promise<ExtensionSettings> {
  if (cachedSettings) return cachedSettings
  const raw = await browser.storage.local.get([SETTINGS_KEY])
  const stored = (raw[SETTINGS_KEY] ?? {}) as Partial<ExtensionSettings>
  const theme = stored.theme === 'dark' ? 'dark' : 'light'

  const validSet = new Set<CategoryId>(FINGERPRINT_CATEGORIES)
  let enabledCategories: CategoryId[] = Array.isArray(stored.enabledCategories)
    ? stored.enabledCategories.filter((c): c is CategoryId => validSet.has(c))
    : [...FINGERPRINT_CATEGORIES]

  if (Array.isArray(stored.enabledCategories)) {
    const knownSet = Array.isArray(stored.knownCategories)
      ? new Set<CategoryId>(stored.knownCategories)
      : new Set<CategoryId>(FINGERPRINT_CATEGORIES.filter((c) => !POST_V1_CATEGORIES.includes(c)))
    const newlyIntroduced = FINGERPRINT_CATEGORIES.filter((c) => !knownSet.has(c))
    if (newlyIntroduced.length > 0) {
      enabledCategories = [...new Set([...enabledCategories, ...newlyIntroduced])]
    }
  }

  cachedSettings = {
    ...DEFAULT_SETTINGS,
    ...stored,
    enabledCategories,
    knownCategories: [...FINGERPRINT_CATEGORIES],
    theme,
  }
  rememberCustomHeaders(cachedSettings)
  return cachedSettings
}

async function saveSettings(patch: Partial<ExtensionSettings>): Promise<ExtensionSettings> {
  const current = await loadSettings()
  const nextTheme = patch.theme === 'dark' || patch.theme === 'light' ? patch.theme : current.theme
  cachedSettings = {
    ...current,
    ...patch,
    knownCategories: [...FINGERPRINT_CATEGORIES],
    theme: nextTheme,
  }
  rememberCustomHeaders(cachedSettings)
  if (patch.ignoredHosts) {
    for (const [tabId, state] of tabRefreshStates.entries()) {
      if (isHostIgnored(state.url, cachedSettings.ignoredHosts)) {
        cancelTabRefresh(tabId)
      }
    }
  }
  await browser.storage.local.set({
    [SETTINGS_KEY]: cachedSettings,
    revert247_theme: nextTheme,
  })
  return cachedSettings
}

function getOrCreateBuffer(tabId: number, url = ''): TabNetworkBuffer {
  let buf = tabBuffers.get(tabId)
  if (!buf) {
    buf = {
      url,
      headers: {},
      cookies: {},
      requests: new Set<string>(),
      scripts: new Set<string>(),
      stylesheets: new Set<string>(),
      updatedAt: Date.now(),
    }
    tabBuffers.set(tabId, buf)
  }
  return buf
}

let webRequestRegistered = false
let permissionSyncSeq = 0

const onHeadersReceived = (details: browser.WebRequest.OnHeadersReceivedDetailsType) => {
  if (details.tabId < 0) return

  if (details.type === 'main_frame') {
    resetTabRefreshState(details.tabId, details.url)
    const fresh = {
      url: details.url,
      headers: {} as Record<string, string[]>,
      cookies: {} as Record<string, string>,
      requests: new Set<string>(),
      scripts: new Set<string>(),
      stylesheets: new Set<string>(),
      updatedAt: Date.now(),
    }
    for (const h of details.responseHeaders ?? []) {
      const name = h.name.toLowerCase()
      const value = h.value ?? ''
      if (name === 'set-cookie') {
        parseSetCookieHeader(value, fresh.cookies)
      } else {
        fresh.headers[name] = [...(fresh.headers[name] ?? []), value]
      }
    }
    tabBuffers.set(details.tabId, fresh)
    void persistTabBuffer(details.tabId, fresh)
    return
  }

  if (details.type === 'sub_frame') {
    const existing = tabBuffers.get(details.tabId) ?? getOrCreateBuffer(details.tabId)
    const priorityHosts = getFingerprintHostSet()
    let mutated =
      addPrioritizedUrl(existing.requests, details.url, MAX_BUFFERED_URLS, priorityHosts) ||
      addPrioritizedUrl(existing.scripts, details.url, MAX_BUFFERED_URLS, priorityHosts)

    let sameOriginFrame = false
    if (existing.url) {
      try {
        sameOriginFrame = new URL(details.url).origin === new URL(existing.url).origin
      } catch {
        sameOriginFrame = false
      }
    }

    for (const h of details.responseHeaders ?? []) {
      const name = h.name.toLowerCase()
      const value = h.value ?? ''
      if (name === 'content-security-policy') {
        for (const cspUrl of extractSubFrameCspUrls(value, details.url)) {
          if (addPrioritizedUrl(existing.requests, cspUrl, MAX_BUFFERED_URLS, priorityHosts)) {
            mutated = true
          }
          if (addPrioritizedUrl(existing.scripts, cspUrl, MAX_BUFFERED_URLS, priorityHosts)) {
            mutated = true
          }
        }
      } else if (sameOriginFrame && name === 'set-cookie') {
        parseSetCookieHeader(value, existing.cookies)
        mutated = true
      } else if (sameOriginFrame && isSameOriginTechHeader(name)) {
        const current = existing.headers[name]
        if (!current) {
          existing.headers[name] = [value]
          mutated = true
        } else if (!current.includes(value) && current.length < MAX_HEADER_VALUES_PER_NAME) {
          current.push(value)
          mutated = true
        }
      }
    }

    if (mutated) {
      existing.updatedAt = Date.now()
      void persistTabBuffer(details.tabId, existing)
    }
    scheduleBoundedRefresh(details.tabId, [details.url])
    return
  }

  if (
    details.type === 'xmlhttprequest' ||
    details.type === 'script' ||
    details.type === 'stylesheet'
  ) {
    const existing = tabBuffers.get(details.tabId)
    if (!existing || !existing.url) return
    try {
      if (new URL(details.url).origin !== new URL(existing.url).origin) return
    } catch {
      return
    }
    // For same-origin static assets (script/stylesheet), only harvest tech headers if main_frame headers
    // were absent (e.g. Service Worker cached HTML or BFCache restore). For XHR/fetch, always merge distinct values.
    if (details.type !== 'xmlhttprequest' && Object.keys(existing.headers).length > 0) {
      return
    }
    let mutated = false
    for (const h of details.responseHeaders ?? []) {
      const name = h.name.toLowerCase()
      const value = h.value ?? ''
      if (name === 'set-cookie') {
        parseSetCookieHeader(value, existing.cookies)
        mutated = true
      } else if (isSameOriginTechHeader(name)) {
        const current = existing.headers[name]
        if (!current) {
          existing.headers[name] = [value]
          mutated = true
        } else if (!current.includes(value) && current.length < MAX_HEADER_VALUES_PER_NAME) {
          current.push(value)
          mutated = true
        }
      }
    }
    if (mutated) {
      existing.updatedAt = Date.now()
      void persistTabBuffer(details.tabId, existing)
    }
  }
}

function recordCompletedRequest(
  buf: TabNetworkBuffer,
  details: browser.WebRequest.OnCompletedDetailsType,
): void {
  const priorityHosts = getFingerprintHostSet()
  addPrioritizedUrl(buf.requests, details.url, MAX_BUFFERED_URLS, priorityHosts)
  if (details.type === 'script' || details.type === 'sub_frame') {
    addPrioritizedUrl(buf.scripts, details.url, MAX_BUFFERED_URLS, priorityHosts)
  } else if (details.type === 'stylesheet') {
    addPrioritizedUrl(buf.stylesheets, details.url, MAX_BUFFERED_URLS, priorityHosts)
  }
  buf.updatedAt = Date.now()
}

function scheduleBoundedRefresh(tabId: number, urls: readonly string[]): void {
  if (tabId < 0 || urls.length === 0) return

  const existingResult = tabResults.get(tabId)
  if (!existingResult || !isScannableUrl(existingResult.url)) return

  if (cachedSettings && isHostIgnored(existingResult.url, cachedSettings.ignoredHosts)) {
    cancelTabRefresh(tabId)
    return
  }

  let state = tabRefreshStates.get(tabId)
  if (!state || state.url !== existingResult.url) {
    if (state?.timer !== undefined) clearTimeout(state.timer)
    state = {
      url: existingResult.url,
      navStartedAt: Date.now(),
      refreshCount: 0,
      scannedHosts: new Set<string>(),
    }
    tabRefreshStates.set(tabId, state)
  }

  if (state.refreshCount >= MAX_AUTO_RESCANS_PER_LOAD) return

  // Only refresh when at least one new host appeared since the previous scan
  let hasNewHost = false
  for (const item of urls) {
    const host = extractHostname(item)
    if (host && !state.scannedHosts.has(host)) {
      hasNewHost = true
      break
    }
  }
  if (!hasNewHost) return
  if (state.timer !== undefined) return

  const targetOffset =
    ASYNC_REFRESH_OFFSETS_MS[state.refreshCount] ??
    ASYNC_REFRESH_OFFSETS_MS[ASYNC_REFRESH_OFFSETS_MS.length - 1]
  const elapsed = Math.max(0, Date.now() - state.navStartedAt)
  const delayMs = Math.max(MIN_ASYNC_REFRESH_DEBOUNCE_MS, targetOffset - elapsed)
  const targetUrl = state.url

  state.timer = setTimeout(() => {
    const current = tabRefreshStates.get(tabId)
    if (!current || current.url !== targetUrl) return
    current.timer = undefined
    if (current.refreshCount >= MAX_AUTO_RESCANS_PER_LOAD) return
    if (cachedSettings && isHostIgnored(targetUrl, cachedSettings.ignoredHosts)) {
      cancelTabRefresh(tabId)
      return
    }
    current.refreshCount += 1
    void autoScanTab(tabId, true)
  }, delayMs)
}

const onRequestCompleted = (details: browser.WebRequest.OnCompletedDetailsType) => {
  if (details.tabId < 0) return
  const shouldRefresh =
    details.type === 'script' || details.type === 'xmlhttprequest' || details.type === 'sub_frame'
  const existing = tabBuffers.get(details.tabId)
  if (existing) {
    recordCompletedRequest(existing, details)
    void persistTabBuffer(details.tabId, existing)
    if (shouldRefresh) scheduleBoundedRefresh(details.tabId, [details.url])
    return
  }

  void (async () => {
    const restored = (await loadTabBuffer(details.tabId)) ?? getOrCreateBuffer(details.tabId)
    recordCompletedRequest(restored, details)
    await persistTabBuffer(details.tabId, restored)
    if (shouldRefresh) scheduleBoundedRefresh(details.tabId, [details.url])
  })()
}

function registerWebRequestObservers(): void {
  if (webRequestRegistered || !browser.webRequest?.onHeadersReceived) return

  let registered = false
  try {
    // Chrome MV3 requires 'extraHeaders' to expose Set-Cookie in responseHeaders
    ;(
      browser.webRequest.onHeadersReceived.addListener as unknown as (
        cb: typeof onHeadersReceived,
        filter: { urls: string[] },
        extra: string[],
      ) => void
    )(onHeadersReceived, { urls: WEB_ORIGINS }, ['responseHeaders', 'extraHeaders'])
    registered = true
  } catch {
    try {
      browser.webRequest.onHeadersReceived.addListener(onHeadersReceived, { urls: WEB_ORIGINS }, [
        'responseHeaders',
      ])
      registered = true
    } catch {
      // Ignore if host permission is required before attaching webRequest listeners
    }
  }

  if (browser.webRequest.onCompleted) {
    try {
      browser.webRequest.onCompleted.addListener(onRequestCompleted, { urls: WEB_ORIGINS })
      registered = true
    } catch {
      // Ignore if host permission is required before attaching webRequest listeners
    }
  }

  if (registered) {
    webRequestRegistered = true
  }
}

function unregisterWebRequestObservers(): void {
  cancelAllTabRefreshes()
  if (!webRequestRegistered) return
  try {
    browser.webRequest?.onHeadersReceived?.removeListener(onHeadersReceived)
    browser.webRequest?.onCompleted?.removeListener(onRequestCompleted)
  } catch {
    // Ignore listener cleanup failures on partial browser implementations
  }
  tabBuffers.clear()
  webRequestRegistered = false
}

async function hasWebHostPermission(): Promise<boolean> {
  if (!browser.permissions?.contains) return false
  try {
    return await browser.permissions.contains({ origins: WEB_ORIGINS })
  } catch {
    return false
  }
}

export async function syncWebRequestObservers(): Promise<boolean> {
  if (!browser.permissions?.contains) return false
  const seq = ++permissionSyncSeq
  // Preload settings so custom-fingerprint header names are known before any header is persisted.
  await loadSettings()
  const granted = await hasWebHostPermission()

  if (seq !== permissionSyncSeq) return granted

  if (granted) {
    registerWebRequestObservers()
  } else {
    unregisterWebRequestObservers()
    await clearAllTabBuffers()
  }
  return granted
}

async function updateBadge(tabId: number, count: number | null): Promise<void> {
  if (!browser.action?.setBadgeText) return
  try {
    await browser.action.setBadgeText({
      tabId,
      text: count === null ? '' : String(count),
    })
    if (count !== null && browser.action.setBadgeBackgroundColor) {
      await browser.action.setBadgeBackgroundColor({ tabId, color: '#FACC15' })
    }
    const actionWithExtras = browser.action as unknown as {
      setBadgeTextColor?: (details: { tabId: number; color: string }) => Promise<void>
      setTitle?: (details: { tabId: number; title: string }) => Promise<void>
    }
    if (count !== null && actionWithExtras.setBadgeTextColor) {
      await actionWithExtras.setBadgeTextColor({ tabId, color: '#0A0A0A' })
    }
    if (actionWithExtras.setTitle) {
      const title =
        count === null
          ? 'Revert247'
          : `Revert247 — ${count} ${count === 1 ? 'technology' : 'technologies'} detected`
      await actionWithExtras.setTitle({ tabId, title })
    }
  } catch {
    // Ignore badge styling errors on browsers with partial badge APIs
  }
}

async function injectScriptsIntoTab(tabId: number): Promise<void> {
  if (!browser.scripting?.executeScript) return

  // Attempt direct MAIN-world injection first so strict-CSP sites still expose JS globals
  try {
    await (
      browser.scripting.executeScript as unknown as (opts: {
        target: { tabId: number }
        files: string[]
        world?: 'MAIN' | 'ISOLATED'
      }) => Promise<unknown>
    )({
      target: { tabId },
      files: ['scripts/injected.js'],
      world: 'MAIN',
    })
  } catch {
    // Fallback handled by content.ts <script> tag injection when world: 'MAIN' is unavailable
  }

  await browser.scripting.executeScript({
    target: { tabId },
    files: ['scripts/content.js'],
  })
}

async function runTabScan(tabId: number, force = false): Promise<TabScanPayload> {
  const settings = await loadSettings()
  const tab = await browser.tabs.get(tabId)
  const url = tab.url

  if (!isScannableUrl(url)) {
    await updateBadge(tabId, null)
    return { status: 'unsupported' }
  }

  if (isHostIgnored(url, settings.ignoredHosts)) {
    cancelTabRefresh(tabId)
    await updateBadge(tabId, null)
    return { status: 'ignored' }
  }

  const cached = await loadTabResult(tabId)
  const existingBuffer = await loadTabBuffer(tabId)
  const hasNewerNetworkActivity = Boolean(
    cached && existingBuffer && existingBuffer.updatedAt > cached.scannedAt,
  )
  if (
    !force &&
    cached &&
    !hasNewerNetworkActivity &&
    cached.url === url &&
    Date.now() - cached.scannedAt < AUTO_SCAN_CACHE_TTL_MS
  ) {
    await updateBadge(tabId, cached.technologies.length)
    return { status: 'ok', result: cached }
  }

  try {
    const { jsPaths, domSelectors, domRules } = extractFingerprintQueryLists(
      settings.customFingerprints,
    )
    await injectScriptsIntoTab(tabId)
    const contentSignals = (await browser.tabs.sendMessage(tabId, {
      type: 'REVERT247_COLLECT_SIGNALS',
      jsPaths,
      domSelectors,
      domRules,
    } satisfies ExtensionMessage)) as ContentCollectResponse

    const probeSignals = await runOptInDeepProbes(url, settings.enableDeepProbes)
    const networkBuffer = await loadTabBuffer(tabId)
    const merged = mergeTabSignals(
      {
        ...contentSignals,
        html: [contentSignals.html ?? '', probeSignals.html ?? ''].filter(Boolean).join('\n'),
      },
      networkBuffer,
    )

    const result = detectTechnologies(merged, {
      customFingerprints: settings.customFingerprints,
      enabledCategories: settings.enabledCategories,
    })

    recordScannedHosts(tabId, url, [
      ...(merged.scripts ?? []),
      ...(merged.stylesheets ?? []),
      ...(merged.requests ?? []),
    ])
    await persistTabResult(tabId, result)
    await updateBadge(tabId, result.technologies.length)
    return { status: 'ok', result }
  } catch (err) {
    // Fallback to passive network header/cookie/script buffer when content injection is blocked
    const networkBuffer = await loadTabBuffer(tabId)
    if (
      networkBuffer &&
      (Object.keys(networkBuffer.headers).length > 0 ||
        Object.keys(networkBuffer.cookies).length > 0 ||
        networkBuffer.scripts.size > 0)
    ) {
      const merged = mergeTabSignals({ url, title: tab.title ?? '' }, networkBuffer)
      const result = detectTechnologies(merged, {
        customFingerprints: settings.customFingerprints,
        enabledCategories: settings.enabledCategories,
      })
      recordScannedHosts(tabId, url, [
        ...(merged.scripts ?? []),
        ...(merged.stylesheets ?? []),
        ...(merged.requests ?? []),
      ])
      await persistTabResult(tabId, result)
      await updateBadge(tabId, result.technologies.length)
      return { status: 'ok', result }
    }
    const msg = err instanceof Error ? err.message : String(err)
    return { status: 'error', error: msg }
  }
}

async function scanTab(tabId: number, force = false): Promise<TabScanPayload> {
  if (!force) {
    const existing = inFlightScans.get(tabId)
    if (existing) return existing
  }
  const promise = runTabScan(tabId, force).finally(() => {
    if (inFlightScans.get(tabId) === promise) {
      inFlightScans.delete(tabId)
    }
  })
  inFlightScans.set(tabId, promise)
  return promise
}

export async function autoScanTab(tabId: number, force = false): Promise<TabScanPayload | null> {
  if (tabId < 0) return null
  const granted = await hasWebHostPermission()
  if (!granted) {
    const cached = await loadTabResult(tabId)
    if (cached) {
      await updateBadge(tabId, cached.technologies.length)
      return { status: 'ok', result: cached }
    }
    return null
  }
  try {
    return await scanTab(tabId, force)
  } catch {
    return null
  }
}

async function autoScanOpenActiveTabs(force = false): Promise<void> {
  if (!browser.tabs?.query) return
  if (!(await hasWebHostPermission())) return
  try {
    const tabs = await browser.tabs.query({ active: true })
    for (const tab of tabs) {
      if (tab.id !== undefined && isScannableUrl(tab.url)) {
        void autoScanTab(tab.id, force)
      }
    }
  } catch {
    // Ignore tab query errors during startup or restricted windows
  }
}

registerWebRequestObservers()
void syncWebRequestObservers().then((granted) => {
  if (granted) void autoScanOpenActiveTabs(false)
})

browser.permissions?.onAdded?.addListener(() => {
  void syncWebRequestObservers().then((granted) => {
    if (granted) void autoScanOpenActiveTabs(true)
  })
})

browser.permissions?.onRemoved?.addListener(() => {
  void syncWebRequestObservers()
})

browser.tabs?.onUpdated?.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && changeInfo.url) {
    resetTabRefreshState(tabId, changeInfo.url)
    void deleteTabResult(tabId)
    void updateBadge(tabId, null)
    return
  }

  const targetUrl = changeInfo.url ?? tab?.url
  if (changeInfo.status === 'complete') {
    if (isScannableUrl(targetUrl)) {
      void autoScanTab(tabId, false)
    } else if (targetUrl) {
      void updateBadge(tabId, null)
    }
    return
  }

  if (changeInfo.url && tab?.status === 'complete' && isScannableUrl(changeInfo.url)) {
    void autoScanTab(tabId, true)
  }
})

browser.tabs?.onActivated?.addListener(({ tabId }) => {
  void (async () => {
    try {
      const tab = await browser.tabs.get(tabId)
      if (!isScannableUrl(tab.url)) {
        await updateBadge(tabId, null)
        return
      }
      const cached = await loadTabResult(tabId)
      if (cached && cached.url === tab.url) {
        await updateBadge(tabId, cached.technologies.length)
        return
      }
      await autoScanTab(tabId, false)
    } catch {
      // Ignore closed or restricted tabs
    }
  })()
})

browser.tabs?.onRemoved?.addListener((tabId) => {
  inFlightScans.delete(tabId)
  void deleteTabState(tabId)
})

browser.runtime.onStartup?.addListener(() => {
  void syncWebRequestObservers().then((granted) => {
    if (granted) void autoScanOpenActiveTabs(false)
  })
})

browser.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    void saveSettings(DEFAULT_SETTINGS)
  }
  void syncWebRequestObservers().then((granted) => {
    if (granted) void autoScanOpenActiveTabs(true)
  })
})

browser.runtime.onMessage.addListener((message: unknown, sender): Promise<unknown> | undefined => {
  if (typeof message !== 'object' || message === null || !('type' in message)) {
    return undefined
  }
  const msg = message as ExtensionMessage

  switch (msg.type) {
    case 'REVERT247_PING':
      return Promise.resolve({
        ok: true,
        version: browser.runtime.getManifest().version,
      })

    case 'REVERT247_SCAN_TAB':
      return scanTab(msg.tabId, Boolean(msg.force))

    case 'REVERT247_GET_TAB_RESULT':
      return (async () => {
        const result = await loadTabResult(msg.tabId)
        return {
          status: result ? 'ok' : 'unsupported',
          result,
        } satisfies TabScanPayload
      })()

    case 'REVERT247_SPA_CHANGED': {
      const tabId = sender.tab?.id
      if (tabId === undefined) return Promise.resolve({ ok: false })
      return (async () => {
        const settings = await loadSettings()
        if (!settings.autoRescanSpa) return { skipped: true }
        resetTabRefreshState(tabId, msg.url)
        return scanTab(tabId, true)
      })()
    }

    case 'REVERT247_DOM_RESOURCES_ADDED': {
      const tabId = sender.tab?.id
      if (tabId === undefined || !Array.isArray(msg.urls)) {
        return Promise.resolve({ ok: false })
      }
      const validUrls = msg.urls
        .filter((u): u is string => typeof u === 'string' && /^https?:\/\//i.test(u))
        .slice(0, 50)
      if (validUrls.length === 0) return Promise.resolve({ ok: true })
      return (async () => {
        const buf = (await loadTabBuffer(tabId)) ?? getOrCreateBuffer(tabId)
        const priorityHosts = getFingerprintHostSet()
        let mutated = false
        for (const u of validUrls) {
          if (addPrioritizedUrl(buf.requests, u, MAX_BUFFERED_URLS, priorityHosts)) {
            mutated = true
          }
          if (/\.css(?:[?#]|$)/i.test(u)) {
            if (addPrioritizedUrl(buf.stylesheets, u, MAX_BUFFERED_URLS, priorityHosts)) {
              mutated = true
            }
          } else if (addPrioritizedUrl(buf.scripts, u, MAX_BUFFERED_URLS, priorityHosts)) {
            mutated = true
          }
        }
        if (mutated) {
          buf.updatedAt = Date.now()
          await persistTabBuffer(tabId, buf)
        }
        scheduleBoundedRefresh(tabId, validUrls)
        return { ok: true }
      })()
    }

    case 'REVERT247_GET_SETTINGS':
      return loadSettings()

    case 'REVERT247_SET_SETTINGS':
      return saveSettings(msg.patch)

    default:
      return undefined
  }
})
