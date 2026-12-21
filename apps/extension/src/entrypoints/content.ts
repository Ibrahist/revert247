// SPDX-License-Identifier: MIT
import type { ColorSample, DomObservation, FontFaceInfo, FontSample } from '@revert247/detector'
import browser from 'webextension-polyfill'
import type {
  ContentCollectResponse,
  DomRuleQuery,
  ExtensionMessage,
  MainWorldMessage,
} from '../types/messages.js'
import { sanitizeMainWorldGlobals } from '../utils/mainWorldGlobals.js'
import { addPrioritizedUrl, MAX_BUFFERED_URLS } from '../utils/urlBuffer.js'

function parseDocumentCookies(cookieString: string): Record<string, string> {
  const out: Record<string, string> = {}
  if (!cookieString) return out
  for (const part of cookieString.split(';')) {
    const eqIdx = part.indexOf('=')
    if (eqIdx <= 0) continue
    const name = part.slice(0, eqIdx).trim()
    if (name) {
      out[name] = ''
    }
  }
  return out
}

interface ContentWindow extends Window {
  __revert247ContentLoaded?: boolean
}

const MAX_HTML_HEAD_CHARS = 240_000
const MAX_HTML_TAIL_CHARS = 80_000
const MAX_INLINE_SCRIPT_CHARS = 56_000
const MAX_CSS_CHARS = 180_000
const MAX_RESOURCE_URLS = MAX_BUFFERED_URLS
const MAX_DOM_MATCHES_PER_RULE = 20
const MAX_SAMPLED_ELEMENTS = 250
const MAIN_WORLD_TIMEOUT_MS = 400
const SPA_DEBOUNCE_MS = 800
const LATE_DOM_THROTTLE_MS = 500
const LATE_DOM_OBSERVER_TTL_MS = 30_000
const MAX_LATE_DOM_URLS_PER_BATCH = 50
const SKIP_VISUAL_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'META',
  'LINK',
  'HEAD',
  'BR',
  'HR',
])

function runWhenIdle(task: () => void): void {
  const w = window as unknown as {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
  }
  if (typeof w.requestIdleCallback === 'function') {
    w.requestIdleCallback(task, { timeout: 200 })
  } else {
    window.setTimeout(task, 0)
  }
}

function collectMetaTags(): Record<string, string[]> {
  const meta: Record<string, string[]> = {}
  const nodes = document.querySelectorAll('meta[name], meta[property], meta[http-equiv]')
  for (const node of nodes) {
    const key =
      node.getAttribute('name') ??
      node.getAttribute('property') ??
      node.getAttribute('http-equiv') ??
      ''
    const content = node.getAttribute('content') ?? ''
    if (!key) continue
    const lower = key.toLowerCase()
    meta[lower] = [...(meta[lower] ?? []), content.slice(0, 512)]
  }
  try {
    const navEntries = performance.getEntriesByType('navigation')
    const firstNav = navEntries[0] as PerformanceNavigationTiming | undefined
    if (firstNav?.nextHopProtocol) {
      meta['x-navigation-protocol'] = [firstNav.nextHopProtocol.toLowerCase()]
    }
  } catch {
    // Ignore Navigation Timing unavailability
  }

  return meta
}

function collectCssSignals(): string[] {
  const chunks: string[] = []
  let totalChars = 0

  const pushChunk = (text: string) => {
    if (!text || totalChars >= MAX_CSS_CHARS) return
    const slice = text.slice(0, MAX_CSS_CHARS - totalChars)
    chunks.push(slice)
    totalChars += slice.length
  }

  for (const styleEl of document.querySelectorAll('style')) {
    pushChunk(styleEl.textContent ?? '')
  }

  for (const sheet of Array.from(document.styleSheets)) {
    try {
      const rules = sheet.cssRules
      if (!rules) continue
      const headLimit = Math.min(rules.length, 250)
      for (let i = 0; i < headLimit; i += 1) {
        const ruleText = rules[i]?.cssText
        if (ruleText) pushChunk(ruleText)
        if (totalChars >= MAX_CSS_CHARS) break
      }
      if (rules.length > headLimit && totalChars < MAX_CSS_CHARS) {
        const tailStart = Math.max(headLimit, rules.length - 80)
        for (let i = tailStart; i < rules.length; i += 1) {
          const ruleText = rules[i]?.cssText
          if (ruleText) pushChunk(ruleText)
          if (totalChars >= MAX_CSS_CHARS) break
        }
      }
    } catch {
      // Cross-origin stylesheets throw SecurityError when reading cssRules
    }
  }

  const collectCustomVarsFrom = (targetEl: Element | null, scopeLabel: string, cap: number) => {
    if (!targetEl) return
    try {
      const styles = getComputedStyle(targetEl)
      const customVars: string[] = []
      for (let i = 0; i < styles.length; i += 1) {
        const prop = styles[i]
        if (prop && prop.startsWith('--')) {
          customVars.push(`${prop}:${styles.getPropertyValue(prop).trim()}`)
        }
        if (customVars.length >= cap) break
      }
      if (customVars.length > 0) {
        pushChunk(`${scopeLabel}{${customVars.join(';')}}`)
      }
    } catch {
      // Ignore computed style failure on synthetic docs
    }
  }

  collectCustomVarsFrom(document.documentElement, ':root', 350)
  collectCustomVarsFrom(document.body, 'body', 200)

  return chunks
}

export function collectDomObservations(
  selectors: string[],
  domRules: Record<string, DomRuleQuery> = {},
): DomObservation[] {
  const observations: DomObservation[] = []

  for (const selector of selectors) {
    try {
      const meta = domRules[selector]
      const inspectsDetails = Boolean(
        (meta?.attributes && meta.attributes.length > 0) ||
        (meta?.properties && meta.properties.length > 0),
      )
      const elements =
        inspectsDetails && typeof document.querySelectorAll === 'function'
          ? Array.from(document.querySelectorAll(selector)).slice(0, MAX_DOM_MATCHES_PER_RULE)
          : (() => {
              const first = document.querySelector(selector)
              return first ? [first] : []
            })()

      for (const el of elements) {
        const attributes: Record<string, string> = {}
        const properties: Record<string, string> = {}

        for (const attrName of meta?.attributes ?? []) {
          if (attrName.endsWith('-')) {
            for (const attr of Array.from(el.attributes)) {
              if (attr.name.startsWith(attrName)) {
                attributes[attrName] = attr.value.slice(0, 128)
                break
              }
            }
          } else {
            const val = el.getAttribute(attrName)
            if (val !== null) attributes[attrName] = val.slice(0, 128)
          }
        }

        for (const propName of meta?.properties ?? []) {
          const val = (el as unknown as Record<string, unknown>)[propName]
          if (val !== undefined && val !== null) {
            properties[propName] = typeof val === 'string' ? val.slice(0, 128) : 'true'
          }
        }

        observations.push({
          selector,
          exists: true,
          text: (el.textContent ?? '').trim().slice(0, 120),
          attributes,
          properties,
        })
      }
    } catch {
      // Invalid CSS selector in custom rule
    }
  }

  return observations
}

function collectFontFaceInfo(): FontFaceInfo[] {
  const byFamily = new Map<string, { weight?: string; status?: string; srcUrls: Set<string> }>()

  const upsert = (rawFamily: string, weight?: string, status?: string, urls: string[] = []) => {
    const family = rawFamily.trim().replace(/^['"]+|['"]+$/g, '')
    if (!family) return
    const existing = byFamily.get(family) ?? { weight, status, srcUrls: new Set<string>() }
    if (status === 'loaded' || !existing.status) existing.status = status
    if (weight && !existing.weight) existing.weight = weight
    for (const url of urls) existing.srcUrls.add(url)
    byFamily.set(family, existing)
  }

  try {
    const docFonts = (
      document as unknown as {
        fonts?: Iterable<{ family: string; weight?: string; status?: string }>
      }
    ).fonts
    if (docFonts) {
      for (const face of docFonts) {
        upsert(face.family, face.weight, face.status)
      }
    }
  } catch {
    // Ignore document.fonts access errors
  }

  for (const sheet of Array.from(document.styleSheets)) {
    try {
      for (const rule of Array.from(sheet.cssRules ?? [])) {
        if (rule.type !== 5) continue
        const style = (rule as CSSFontFaceRule).style
        const family = style.getPropertyValue('font-family')
        const weight = style.getPropertyValue('font-weight')
        const src = style.getPropertyValue('src')
        const urls = [...src.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi)]
          .map((m) => m[1] ?? '')
          .filter(Boolean)
        upsert(family, weight || undefined, undefined, urls)
      }
    } catch {
      // Cross-origin stylesheets throw SecurityError
    }
  }

  return [...byFamily.entries()].map(([family, info]) => ({
    family,
    weight: info.weight,
    status: info.status,
    srcUrls: [...info.srcUrls],
  }))
}

function collectVisualSamples(): { fontSamples: FontSample[]; colorSamples: ColorSample[] } {
  const fontSamples: FontSample[] = []
  const colorSamples: ColorSample[] = []

  // Sample CSS color variables from :root
  try {
    const rootStyle = getComputedStyle(document.documentElement)
    let varCount = 0
    for (let i = 0; i < rootStyle.length && varCount < 40; i += 1) {
      const prop = rootStyle[i]
      if (!prop || !prop.startsWith('--')) continue
      const val = rootStyle.getPropertyValue(prop).trim()
      if (/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|oklch|oklab|lch|lab|color)\()/i.test(val)) {
        colorSamples.push({ cssColor: val, channel: 'variable', area: 400, count: 1 })
        varCount += 1
      }
    }
  } catch {
    // Ignore computed style failure on synthetic documents
  }

  const candidates = document.body
    ? [document.body, ...Array.from(document.body.querySelectorAll('*'))]
    : []

  let sampled = 0
  for (const el of candidates) {
    if (sampled >= MAX_SAMPLED_ELEMENTS) break
    if (SKIP_VISUAL_TAGS.has(el.tagName)) continue

    const rect = el.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) continue

    const style = getComputedStyle(el)
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
      continue
    }

    sampled += 1
    const area = Math.min(rect.width * rect.height, 1_500_000)

    if (style.backgroundColor) {
      colorSamples.push({ cssColor: style.backgroundColor, channel: 'background', area })
    }

    let directTextLen = 0
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) {
        directTextLen += (node.textContent ?? '').trim().length
      }
    }

    if (directTextLen > 0) {
      if (style.color) {
        colorSamples.push({
          cssColor: style.color,
          channel: 'text',
          area: Math.max(16, area * 0.35),
        })
      }
      fontSamples.push({
        fontFamily: style.fontFamily,
        fontWeight: style.fontWeight,
        textLength: directTextLen,
        visibleArea: area,
      })
    }

    if (parseFloat(style.borderTopWidth) > 0 && style.borderTopColor) {
      colorSamples.push({
        cssColor: style.borderTopColor,
        channel: 'border',
        area: Math.max(8, rect.width),
      })
    }
  }

  return { fontSamples, colorSamples }
}

function injectMainWorldFallback(onLoaded: () => void): void {
  if (document.querySelector('script[data-revert247-injected="1"]')) return
  try {
    const script = document.createElement('script')
    script.src = browser.runtime.getURL('scripts/injected.js')
    script.dataset.revert247Injected = '1'
    script.onload = () => {
      script.remove()
      onLoaded()
    }
    script.onerror = () => script.remove()
    ;(document.head || document.documentElement).appendChild(script)
  } catch {
    // Ignore injection error under restricted documents
  }
}

function queryMainWorldGlobals(
  paths: string[],
): Promise<Record<string, string | number | boolean | null>> {
  return new Promise((resolve) => {
    const nonce = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    let settled = false

    const timer = window.setTimeout(() => {
      if (settled) return
      settled = true
      window.removeEventListener('message', onMessage)
      resolve({})
    }, MAIN_WORLD_TIMEOUT_MS)

    const onMessage = (event: MessageEvent<unknown>) => {
      if (event.source !== window) return
      const data = event.data as Partial<MainWorldMessage> | null
      if (
        !data ||
        data.source !== 'revert247-injected' ||
        data.type !== 'GLOBALS_RESULT' ||
        data.nonce !== nonce
      ) {
        return
      }
      if (settled) return
      settled = true
      window.clearTimeout(timer)
      window.removeEventListener('message', onMessage)
      resolve(sanitizeMainWorldGlobals(data.globals, paths))
    }

    const sendReadRequest = () => {
      if (settled) return
      window.postMessage(
        {
          source: 'revert247-content',
          type: 'READ_GLOBALS',
          nonce,
          paths,
        },
        '*',
      )
    }

    window.addEventListener('message', onMessage)
    // Post immediately in case background already injected injected.js into world: 'MAIN',
    // and re-post once fallback <script> finishes loading if needed.
    sendReadRequest()
    injectMainWorldFallback(sendReadRequest)
  })
}

export async function collectPageSignals(queryLists?: {
  jsPaths?: string[]
  domSelectors?: string[]
  domRules?: Record<string, DomRuleQuery>
}): Promise<ContentCollectResponse> {
  const jsPaths = queryLists?.jsPaths ?? []
  const domSelectors = queryLists?.domSelectors ?? []
  const domRules = queryLists?.domRules ?? {}
  const jsGlobals = await queryMainWorldGlobals(jsPaths)

  return new Promise((resolve, reject) => {
    runWhenIdle(() => {
      try {
        const scripts = new Set<string>()
        const stylesheets = new Set<string>()
        const requests = new Set<string>()

        const resolveHttpUrl = (raw: unknown): string | null => {
          if (typeof raw !== 'string') return null
          const trimmed = raw.trim()
          if (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return null
          if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
          if (trimmed.startsWith('//')) return `${window.location.protocol}${trimmed}`
          try {
            const parsed = new URL(trimmed, window.location.href)
            if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
              return parsed.href
            }
          } catch {
            return null
          }
          return null
        }

        const addScript = (url: unknown) => {
          const resolved = resolveHttpUrl(url)
          if (resolved) addPrioritizedUrl(scripts, resolved, MAX_RESOURCE_URLS)
        }

        const addStylesheet = (url: unknown) => {
          const resolved = resolveHttpUrl(url)
          if (resolved) addPrioritizedUrl(stylesheets, resolved, MAX_RESOURCE_URLS)
        }

        const addRequest = (url: unknown) => {
          const resolved = resolveHttpUrl(url)
          if (resolved) addPrioritizedUrl(requests, resolved, MAX_RESOURCE_URLS)
        }

        for (const el of Array.from(document.querySelectorAll('script[src]'))) {
          addScript((el as HTMLScriptElement).src || el.getAttribute('src'))
        }

        for (const el of Array.from(document.querySelectorAll('link[rel="stylesheet"][href]'))) {
          addStylesheet((el as HTMLLinkElement).href || el.getAttribute('href'))
        }

        const addSrcsetUrls = (srcset: string | null | undefined) => {
          if (!srcset || requests.size >= MAX_RESOURCE_URLS) return
          for (const candidate of srcset.split(',')) {
            const urlToken = candidate.trim().split(/\s+/)[0]
            if (urlToken) addRequest(urlToken)
            if (requests.size >= MAX_RESOURCE_URLS) break
          }
        }

        for (const iframe of Array.from(
          document.querySelectorAll('iframe[src], iframe[data-src], embed[src], object[data]'),
        )) {
          const frameUrl =
            iframe.getAttribute('src') ??
            iframe.getAttribute('data-src') ??
            iframe.getAttribute('data')
          addRequest(frameUrl)
          addScript(frameUrl)
        }

        for (const link of Array.from(
          document.querySelectorAll(
            'link[rel="preconnect"][href], link[rel="dns-prefetch"][href], link[rel="preload"][href], link[rel="modulepreload"][href], link[rel*="icon"][href], link[rel="manifest"][href]',
          ),
        )) {
          addRequest(link.getAttribute('href') ?? (link as HTMLLinkElement).href)
        }

        for (const media of Array.from(
          document.querySelectorAll(
            'video[src], video[poster], video source[src], audio source[src], img[src], img[data-src], img[srcset], img[data-srcset], source[srcset]',
          ),
        )) {
          const el = media as HTMLImageElement | HTMLSourceElement | HTMLVideoElement
          if ('src' in el && typeof el.src === 'string' && el.src) addRequest(el.src)
          addRequest(media.getAttribute('data-src'))
          addRequest(media.getAttribute('poster'))
          addSrcsetUrls(media.getAttribute('srcset'))
          addSrcsetUrls(media.getAttribute('data-srcset'))
        }

        for (const form of Array.from(document.querySelectorAll('form[action]'))) {
          // Use getAttribute('action') to avoid DOM clobbering when a form contains <input name="action">
          addRequest(form.getAttribute('action'))
        }

        try {
          const perfEntries = performance.getEntriesByType('resource')
          for (const entry of perfEntries) {
            const res = entry as PerformanceResourceTiming
            const name = res.name
            if (!name) continue
            addRequest(name)
            if (res.initiatorType === 'script' || res.initiatorType === 'iframe') {
              addScript(name)
            } else if (
              (res.initiatorType === 'link' || res.initiatorType === 'css') &&
              name.includes('.css')
            ) {
              addStylesheet(name)
            }
          }
        } catch {
          // Ignore Performance API unavailability in restricted contexts
        }

        const rawHtml = document.documentElement?.outerHTML ?? ''
        let html =
          rawHtml.length <= MAX_HTML_HEAD_CHARS + MAX_HTML_TAIL_CHARS
            ? rawHtml
            : `${rawHtml.slice(0, MAX_HTML_HEAD_CHARS)}\n${rawHtml.slice(-MAX_HTML_TAIL_CHARS)}`

        if (rawHtml.length > MAX_HTML_HEAD_CHARS + MAX_HTML_TAIL_CHARS) {
          let inlineChars = 0
          const inlineSnippets: string[] = []
          if (document.body) {
            const bodyAttrs = Array.from(document.body.attributes)
              .slice(0, 12)
              .map((a) => `${a.name}="${a.value.slice(0, 200)}"`)
              .join(' ')
            if (bodyAttrs) {
              inlineSnippets.push(`<body ${bodyAttrs}>`)
            }
          }
          const inlineScripts = Array.from(document.querySelectorAll('script:not([src])'))
          // Prioritize framework hydration payloads and explicit id/class/JSON-LD scripts before generic blocks
          const scriptPriority = (el: Element): number => {
            const id = el.id
            const type = el.getAttribute('type') ?? ''
            if (
              id === '__NEXT_DATA__' ||
              id === '__NUXT_DATA__' ||
              id === 'ng-state' ||
              type === 'qwik/json' ||
              el.hasAttribute('data-sveltekit-hydrated')
            ) {
              return 0
            }
            if (id || el.className || type.includes('json')) return 1
            return 2
          }
          inlineScripts.sort((a, b) => scriptPriority(a) - scriptPriority(b))
          for (const scriptEl of inlineScripts) {
            if (inlineChars >= MAX_INLINE_SCRIPT_CHARS) break
            const content = scriptEl.textContent?.trim() ?? ''
            if (!content) continue
            const idAttr = scriptEl.id ? ` id="${scriptEl.id}"` : ''
            const classAttr =
              typeof scriptEl.className === 'string' && scriptEl.className
                ? ` class="${scriptEl.className}"`
                : ''
            const slice = content.slice(0, Math.min(4000, MAX_INLINE_SCRIPT_CHARS - inlineChars))
            inlineSnippets.push(`<script${idAttr}${classAttr}>${slice}</script>`)
            inlineChars += slice.length
          }
          if (inlineSnippets.length > 0) {
            html = `${html}\n${inlineSnippets.join('\n')}`
          }
        }

        const fontFaces = collectFontFaceInfo()
        for (const face of fontFaces) {
          for (const srcUrl of face.srcUrls) {
            addRequest(srcUrl)
          }
        }

        const { fontSamples, colorSamples } = collectVisualSamples()

        resolve({
          url: window.location.href,
          title: document.title ?? '',
          html,
          cookies: parseDocumentCookies(document.cookie ?? ''),
          scripts: [...scripts],
          stylesheets: [...stylesheets],
          requests: [...requests],
          meta: collectMetaTags(),
          dom: collectDomObservations(domSelectors, domRules),
          js: jsGlobals,
          css: collectCssSignals(),
          fontSamples,
          fontFaces,
          colorSamples,
        })
      } catch (err) {
        reject(err)
      }
    })
  })
}

function setupSpaObservers(): void {
  let lastNotifiedUrl = window.location.href
  let debounceTimer: number | undefined

  const scheduleSpaNotify = (nextUrl: string) => {
    if (nextUrl === lastNotifiedUrl) return
    lastNotifiedUrl = nextUrl
    if (debounceTimer !== undefined) {
      window.clearTimeout(debounceTimer)
    }
    debounceTimer = window.setTimeout(() => {
      void browser.runtime.sendMessage({
        type: 'REVERT247_SPA_CHANGED',
        url: nextUrl,
      } satisfies ExtensionMessage)
    }, SPA_DEBOUNCE_MS)
  }

  window.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (event.source !== window) return
    const data = event.data as Partial<MainWorldMessage> | null
    if (data?.source === 'revert247-injected' && data.type === 'SPA_NAV' && data.url) {
      scheduleSpaNotify(data.url)
    }
  })

  if (document.body) {
    const observer = new MutationObserver(() => {
      if (window.location.href !== lastNotifiedUrl) {
        scheduleSpaNotify(window.location.href)
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })
  }
}

function extractResourceUrlFromElement(el: Element): string | null {
  const tag = el.tagName
  let raw: string | null = null
  if (tag === 'SCRIPT' || tag === 'IFRAME') {
    raw = el.getAttribute('src')
  } else if (tag === 'LINK') {
    const rel = (el.getAttribute('rel') ?? '').toLowerCase()
    if (rel.split(/\s+/).includes('stylesheet')) {
      raw = el.getAttribute('href')
    }
  }
  if (!raw) return null
  const trimmed = raw.trim()
  if (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return null
  try {
    const parsed = new URL(trimmed, window.location.href)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href
    }
  } catch {
    return null
  }
  return null
}

/**
 * Observes late `<script src>`, `<iframe src>`, and `<link rel="stylesheet">` DOM additions
 * using a childList-only MutationObserver with a 500 ms trailing throttle and 30 s auto-disconnect.
 */
export function setupLateDomResourceObserver(options?: {
  throttleMs?: number
  ttlMs?: number
  onBatch?: (urls: string[]) => void
}): () => void {
  const root = document.documentElement ?? document.body
  if (!root || typeof MutationObserver !== 'function') {
    return () => undefined
  }

  const throttleMs = options?.throttleMs ?? LATE_DOM_THROTTLE_MS
  const ttlMs = options?.ttlMs ?? LATE_DOM_OBSERVER_TTL_MS
  const notify =
    options?.onBatch ??
    ((urls: string[]) => {
      void browser.runtime
        .sendMessage({
          type: 'REVERT247_DOM_RESOURCES_ADDED',
          urls,
        } satisfies ExtensionMessage)
        .catch(() => undefined)
    })

  const seenUrls = new Set<string>()
  const pendingUrls = new Set<string>()
  let throttleTimer: number | undefined
  let ttlTimer: number | undefined
  let disconnected = false

  const flush = () => {
    if (throttleTimer !== undefined) {
      window.clearTimeout(throttleTimer)
      throttleTimer = undefined
    }
    if (pendingUrls.size === 0) return
    const batch = [...pendingUrls].slice(0, MAX_LATE_DOM_URLS_PER_BATCH)
    pendingUrls.clear()
    notify(batch)
  }

  const scheduleFlush = () => {
    if (throttleTimer !== undefined) {
      window.clearTimeout(throttleTimer)
    }
    throttleTimer = window.setTimeout(flush, throttleMs)
  }

  const inspectElement = (el: Element) => {
    const direct = extractResourceUrlFromElement(el)
    if (direct && !seenUrls.has(direct)) {
      seenUrls.add(direct)
      pendingUrls.add(direct)
    }
    if (el.childElementCount > 0) {
      const nested = el.querySelectorAll('script[src], iframe[src], link[rel~="stylesheet"][href]')
      for (const child of Array.from(nested)) {
        const url = extractResourceUrlFromElement(child)
        if (url && !seenUrls.has(url)) {
          seenUrls.add(url)
          pendingUrls.add(url)
        }
      }
    }
  }

  const observer = new MutationObserver((mutations) => {
    if (disconnected) return
    const before = pendingUrls.size
    for (const mutation of mutations) {
      for (const node of Array.from(mutation.addedNodes)) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          inspectElement(node as Element)
        }
      }
    }
    if (pendingUrls.size > before) {
      scheduleFlush()
    }
  })

  observer.observe(root, { childList: true, subtree: true })

  const disconnect = () => {
    if (disconnected) return
    disconnected = true
    observer.disconnect()
    if (ttlTimer !== undefined) {
      window.clearTimeout(ttlTimer)
      ttlTimer = undefined
    }
    flush()
  }

  ttlTimer = window.setTimeout(disconnect, ttlMs)
  return disconnect
}

function bootstrapContentScript(): void {
  const win = window as ContentWindow
  if (win.__revert247ContentLoaded) return
  win.__revert247ContentLoaded = true

  setupSpaObservers()
  setupLateDomResourceObserver()

  browser.runtime.onMessage.addListener((message: unknown) => {
    if (
      typeof message === 'object' &&
      message !== null &&
      'type' in message &&
      (message as ExtensionMessage).type === 'REVERT247_COLLECT_SIGNALS'
    ) {
      const msg = message as Extract<ExtensionMessage, { type: 'REVERT247_COLLECT_SIGNALS' }>
      return collectPageSignals({
        jsPaths: msg.jsPaths,
        domSelectors: msg.domSelectors,
        domRules: msg.domRules,
      })
    }
    return undefined
  })
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  bootstrapContentScript()
}
