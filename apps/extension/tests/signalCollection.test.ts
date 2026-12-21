// SPDX-License-Identifier: MIT
import { getFingerprints } from '@revert247/fingerprints'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  addPrioritizedUrl,
  buildFingerprintHostSet,
  extractSubFrameCspUrls,
  isFingerprintHost,
  MAX_BUFFERED_URLS,
  urlDedupeKey,
} from '../src/utils/urlBuffer.js'

const state = vi.hoisted(() => ({
  hasHostPerm: true,
  storageLocal: {} as Record<string, unknown>,
  storageSession: {} as Record<string, unknown>,
  onHeadersListeners: [] as Array<(details: unknown) => void>,
  onCompletedListeners: [] as Array<(details: unknown) => void>,
  onTabRemovedListeners: [] as Array<(tabId: number) => void>,
  onTabUpdatedListeners: [] as Array<(tabId: number, changeInfo: unknown, tab: unknown) => void>,
  onMessageListener: null as
    ((msg: unknown, sender: unknown) => Promise<unknown> | undefined) | null,
  tabsGet: vi.fn(),
  tabsSendMessage: vi.fn(),
}))

function createStorageMock(backing: () => Record<string, unknown>) {
  return {
    get: vi.fn(async (keys?: string | string[] | null) => {
      const store = backing()
      if (keys === undefined || keys === null) return { ...store }
      const list = Array.isArray(keys) ? keys : [keys]
      const out: Record<string, unknown> = {}
      for (const k of list) {
        if (k in store) out[k] = store[k]
      }
      return out
    }),
    set: vi.fn(async (items: Record<string, unknown>) => {
      Object.assign(backing(), JSON.parse(JSON.stringify(items)))
    }),
    remove: vi.fn(async (keys: string | string[]) => {
      const store = backing()
      const list = Array.isArray(keys) ? keys : [keys]
      for (const k of list) delete store[k]
    }),
  }
}

vi.mock('webextension-polyfill', () => ({
  default: {
    permissions: {
      contains: vi.fn(async () => state.hasHostPerm),
      onAdded: { addListener: vi.fn() },
      onRemoved: { addListener: vi.fn() },
    },
    webRequest: {
      onHeadersReceived: {
        addListener: vi.fn((cb: (details: unknown) => void) => {
          state.onHeadersListeners.push(cb)
        }),
        removeListener: vi.fn((cb: (details: unknown) => void) => {
          state.onHeadersListeners = state.onHeadersListeners.filter((l) => l !== cb)
        }),
      },
      onCompleted: {
        addListener: vi.fn((cb: (details: unknown) => void) => {
          state.onCompletedListeners.push(cb)
        }),
        removeListener: vi.fn((cb: (details: unknown) => void) => {
          state.onCompletedListeners = state.onCompletedListeners.filter((l) => l !== cb)
        }),
      },
    },
    tabs: {
      get: state.tabsGet,
      sendMessage: state.tabsSendMessage,
      onRemoved: {
        addListener: vi.fn((cb: (tabId: number) => void) => {
          state.onTabRemovedListeners.push(cb)
        }),
      },
      onUpdated: {
        addListener: vi.fn((cb: (tabId: number, changeInfo: unknown, tab: unknown) => void) => {
          state.onTabUpdatedListeners.push(cb)
        }),
      },
    },
    scripting: {
      executeScript: vi.fn(async () => []),
    },
    action: {
      setBadgeText: vi.fn(async () => undefined),
      setBadgeBackgroundColor: vi.fn(async () => undefined),
    },
    runtime: {
      onInstalled: { addListener: vi.fn() },
      onMessage: {
        addListener: vi.fn(
          (cb: (msg: unknown, sender: unknown) => Promise<unknown> | undefined) => {
            state.onMessageListener = cb
          },
        ),
      },
      getManifest: vi.fn(() => ({ version: '1.1.0' })),
    },
    get storage() {
      return {
        local: createStorageMock(() => state.storageLocal),
        session: createStorageMock(() => state.storageSession),
      }
    },
  },
}))

const EMPTY_CONTENT_RESPONSE = {
  url: 'https://shop.example.com/',
  title: 'Example Shop',
  html: '<html><body>Hello</body></html>',
  cookies: {},
  scripts: [],
  stylesheets: [],
  requests: [],
  meta: {},
  dom: [],
  js: {},
  css: [],
  fontSamples: [],
  fontFaces: [],
  colorSamples: [],
}

describe('URL buffer deduplication and priority cap retention', () => {
  it('dedupes noisy query params by origin+pathname while preserving product id and font family', () => {
    expect(urlDedupeKey('https://ads.example.com/pixel?cb=123#top')).toBe(
      'https://ads.example.com/pixel',
    )
    expect(urlDedupeKey('https://ads.example.com/pixel?cb=999')).toBe(
      'https://ads.example.com/pixel',
    )
    expect(urlDedupeKey('https://www.googletagmanager.com/gtag/js?id=G-111')).not.toBe(
      urlDedupeKey('https://www.googletagmanager.com/gtag/js?id=AW-222'),
    )
    expect(urlDedupeKey('https://fonts.googleapis.com/css2?family=Inter')).not.toBe(
      urlDedupeKey('https://fonts.googleapis.com/css2?family=Roboto'),
    )
  })

  it('retains fingerprint-relevant hosts when over the 2,000 URL cap', () => {
    const priorityHosts = buildFingerprintHostSet(getFingerprints())
    expect(isFingerprintHost('js.stripe.com', priorityHosts)).toBe(true)
    expect(isFingerprintHost('d123.cloudfront.net', priorityHosts)).toBe(true)
    expect(isFingerprintHost('random-tracker-noise.invalid', priorityHosts)).toBe(false)

    const bucket = new Set<string>()
    // 500 query-variant pings to the same pathname collapse into 1 entry
    for (let i = 0; i < 500; i++) {
      addPrioritizedUrl(
        bucket,
        `https://noise.invalid/ping?cb=${i}`,
        MAX_BUFFERED_URLS,
        priorityHosts,
      )
    }
    expect(bucket.size).toBe(1)

    // Fill bucket to the full 2,000 cap with distinct non-priority URLs
    for (let i = 0; i < MAX_BUFFERED_URLS + 50; i++) {
      addPrioritizedUrl(
        bucket,
        `https://noise-${i}.invalid/asset/${i}.jpg`,
        MAX_BUFFERED_URLS,
        priorityHosts,
      )
    }
    expect(bucket.size).toBe(MAX_BUFFERED_URLS)

    // Incoming fingerprint-relevant URLs must evict non-priority noise and stay stored
    const addedStripe = addPrioritizedUrl(
      bucket,
      'https://js.stripe.com/v3/',
      MAX_BUFFERED_URLS,
      priorityHosts,
    )
    const addedIntercom = addPrioritizedUrl(
      bucket,
      'https://widget.intercom.io/widget/abc123',
      MAX_BUFFERED_URLS,
      priorityHosts,
    )
    expect(addedStripe).toBe(true)
    expect(addedIntercom).toBe(true)
    expect(bucket.size).toBe(MAX_BUFFERED_URLS)
    expect(bucket.has('https://js.stripe.com/v3/')).toBe(true)
    expect(bucket.has('https://widget.intercom.io/widget/abc123')).toBe(true)
  })

  it('extracts same-site CSP URLs from sub-frames while ignoring unrelated third-party allowlists', () => {
    const urls = extractSubFrameCspUrls(
      "script-src 'self' https://js.stripe.com/v3/ https://www.youtube.com/iframe_api; report-uri /csp-report?app=Stripe",
      'https://checkout.stripe.com/frame',
    )
    expect(urls).toContain('https://js.stripe.com/v3/')
    expect(urls).toContain('https://checkout.stripe.com/csp-report?app=Stripe')
    expect(urls.some((u) => u.includes('youtube.com'))).toBe(false)
  })
})

describe('Bounded repeated rescans and sub-frame signal collection', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.resetModules()
    state.hasHostPerm = true
    state.storageLocal = {}
    state.storageSession = {}
    state.onHeadersListeners = []
    state.onCompletedListeners = []
    state.onTabRemovedListeners = []
    state.onTabUpdatedListeners = []
    state.onMessageListener = null
    state.tabsGet.mockReset().mockResolvedValue({ id: 11, url: 'https://shop.example.com/' })
    state.tabsSendMessage.mockReset().mockResolvedValue(EMPTY_CONTENT_RESPONSE)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('runs at most 4 bounded rescans when new hosts arrive and ignores duplicate hosts', async () => {
    const worker = await import('../src/entrypoints/background.js')
    await worker.syncWebRequestObservers()

    // Initial page load + initial scan
    state.onHeadersListeners[0]!({
      tabId: 11,
      type: 'main_frame',
      url: 'https://shop.example.com/',
      responseHeaders: [{ name: 'Server', value: 'nginx/1.26.2' }],
    })
    await state.onMessageListener!({ type: 'REVERT247_SCAN_TAB', tabId: 11, force: true }, {})
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(1)

    // Duplicate host already scanned should NOT schedule a rescan
    state.onCompletedListeners[0]!({
      tabId: 11,
      type: 'script',
      url: 'https://shop.example.com/chunk-2.js',
    })
    await vi.advanceTimersByTimeAsync(5_000)
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(1)

    // Emit 5 distinct new hosts over time -> must fire at most 4 automatic rescans (+1.2s, +4s, +10s, +25s)
    const lateHosts = [
      'https://widget.intercom.io/widget/abc',
      'https://www.googletagmanager.com/gtag/js?id=G-12345',
      'https://static.hotjar.com/c/hotjar-1.js',
      'https://js.stripe.com/v3/',
      'https://cdn.segment.com/analytics.js/v1/key/analytics.min.js',
    ]

    for (const url of lateHosts) {
      state.onCompletedListeners[0]!({
        tabId: 11,
        type: 'script',
        url,
      })
      await vi.advanceTimersByTimeAsync(26_000)
    }

    // 1 initial scan + 4 bounded automatic rescans = 5 total scans (never 6!)
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(5)

    // Navigation resets the rescan budget for the new page load
    state.onHeadersListeners[0]!({
      tabId: 11,
      type: 'main_frame',
      url: 'https://shop.example.com/checkout',
      responseHeaders: [{ name: 'Server', value: 'nginx/1.26.2' }],
    })
    state.tabsGet.mockResolvedValue({ id: 11, url: 'https://shop.example.com/checkout' })
    await state.onMessageListener!({ type: 'REVERT247_SCAN_TAB', tabId: 11, force: true }, {})
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(6)

    state.onCompletedListeners[0]!({
      tabId: 11,
      type: 'script',
      url: 'https://js.stripe.com/v3/',
    })
    await vi.advanceTimersByTimeAsync(2_000)
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(7)
  })

  it('cancels pending rescan timers on tab close, host pause, and permission revocation', async () => {
    const worker = await import('../src/entrypoints/background.js')
    await worker.syncWebRequestObservers()

    const startAndQueueLateScript = async (tabId: number) => {
      state.tabsGet.mockResolvedValue({ id: tabId, url: 'https://shop.example.com/' })
      state.onHeadersListeners[0]!({
        tabId,
        type: 'main_frame',
        url: 'https://shop.example.com/',
        responseHeaders: [],
      })
      await state.onMessageListener!({ type: 'REVERT247_SCAN_TAB', tabId, force: true }, {})
      state.onCompletedListeners[0]!({
        tabId,
        type: 'script',
        url: 'https://widget.intercom.io/widget/abc',
      })
    }

    // 1. Tab close cancels timer
    await startAndQueueLateScript(21)
    const callsAfterInit1 = state.tabsSendMessage.mock.calls.length
    state.onTabRemovedListeners[0]!(21)
    await vi.advanceTimersByTimeAsync(5_000)
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(callsAfterInit1)

    // 2. Pausing/ignoring the host cancels timer
    await startAndQueueLateScript(22)
    const callsAfterInit2 = state.tabsSendMessage.mock.calls.length
    await state.onMessageListener!(
      { type: 'REVERT247_SET_SETTINGS', patch: { ignoredHosts: ['shop.example.com'] } },
      {},
    )
    await vi.advanceTimersByTimeAsync(5_000)
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(callsAfterInit2)

    // Unpause for next sub-case
    await state.onMessageListener!(
      { type: 'REVERT247_SET_SETTINGS', patch: { ignoredHosts: [] } },
      {},
    )

    // 3. Revoking host permissions cancels timer
    await startAndQueueLateScript(23)
    const callsAfterInit3 = state.tabsSendMessage.mock.calls.length
    state.hasHostPerm = false
    await worker.syncWebRequestObservers()
    await vi.advanceTimersByTimeAsync(5_000)
    expect(state.tabsSendMessage).toHaveBeenCalledTimes(callsAfterInit3)
  })

  it('records sub_frame URLs for iframe-only vendors without polluting main-frame Server headers', async () => {
    const worker = await import('../src/entrypoints/background.js')
    await worker.syncWebRequestObservers()

    state.onHeadersListeners[0]!({
      tabId: 11,
      type: 'main_frame',
      url: 'https://shop.example.com/',
      responseHeaders: [{ name: 'Server', value: 'nginx/1.26.2' }],
    })
    // Cross-origin Stripe Elements iframe with unrelated Server header
    state.onHeadersListeners[0]!({
      tabId: 11,
      type: 'sub_frame',
      url: 'https://js.stripe.com/v3/elements-inner-card.html',
      responseHeaders: [{ name: 'Server', value: 'Apache/2.4.58' }],
    })
    // Also test REVERT247_DOM_RESOURCES_ADDED from late DOM observer
    await state.onMessageListener!(
      {
        type: 'REVERT247_DOM_RESOURCES_ADDED',
        urls: ['https://player.vimeo.com/video/123456'],
      },
      { tab: { id: 11 } },
    )

    const scan = (await state.onMessageListener!(
      { type: 'REVERT247_SCAN_TAB', tabId: 11, force: true },
      {},
    )) as { status: string; result?: { technologies: Array<{ name: string }> } }

    const names = scan.result?.technologies.map((t) => t.name) ?? []
    expect(names).toEqual(expect.arrayContaining(['Nginx', 'Stripe', 'Vimeo Player']))
    expect(names).not.toContain('Apache HTTP Server')
  })
})

describe('Late DOM resource observer and DOM-clobbered form resilience', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('batches late script/iframe/stylesheet additions with a 500 ms trailing throttle and disconnects after 30 s', async () => {
    let observerCallback:
      ((mutations: Array<{ addedNodes: Array<Record<string, unknown>> }>) => void) | null = null
    const disconnectSpy = vi.fn()
    const observeSpy = vi.fn()

    class MockMutationObserver {
      constructor(cb: (mutations: Array<{ addedNodes: Array<Record<string, unknown>> }>) => void) {
        observerCallback = cb
      }
      observe = observeSpy
      disconnect = disconnectSpy
    }

    vi.stubGlobal('Node', { ELEMENT_NODE: 1, TEXT_NODE: 3 })
    vi.stubGlobal('MutationObserver', MockMutationObserver)
    vi.stubGlobal('window', {
      __revert247ContentLoaded: true,
      location: { href: 'https://app.example.com/', protocol: 'https:' },
      setTimeout: globalThis.setTimeout,
      clearTimeout: globalThis.clearTimeout,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })
    vi.stubGlobal('document', {
      documentElement: {},
      body: {},
    })

    const { setupLateDomResourceObserver } = await import('../src/entrypoints/content.js')
    const batches: string[][] = []
    setupLateDomResourceObserver({
      throttleMs: 500,
      ttlMs: 30_000,
      onBatch: (urls) => batches.push(urls),
    })

    expect(observeSpy).toHaveBeenCalledWith(expect.anything(), { childList: true, subtree: true })

    // Text nodes are ignored
    observerCallback!([{ addedNodes: [{ nodeType: 3 }] }])
    await vi.advanceTimersByTimeAsync(600)
    expect(batches).toHaveLength(0)

    // Script + iframe added 200ms apart coalesce into a single trailing batch after 500ms
    observerCallback!([
      {
        addedNodes: [
          {
            nodeType: 1,
            tagName: 'SCRIPT',
            childElementCount: 0,
            getAttribute: (name: string) =>
              name === 'src' ? 'https://widget.intercom.io/widget/abc' : null,
          },
        ],
      },
    ])
    await vi.advanceTimersByTimeAsync(200)
    observerCallback!([
      {
        addedNodes: [
          {
            nodeType: 1,
            tagName: 'IFRAME',
            childElementCount: 0,
            getAttribute: (name: string) =>
              name === 'src' ? 'https://player.vimeo.com/video/42' : null,
          },
          {
            nodeType: 1,
            tagName: 'LINK',
            childElementCount: 0,
            getAttribute: (name: string) =>
              name === 'rel'
                ? 'stylesheet'
                : name === 'href'
                  ? 'https://cdn.example.net/theme.css'
                  : null,
          },
        ],
      },
    ])
    expect(batches).toHaveLength(0)

    await vi.advanceTimersByTimeAsync(500)
    expect(batches).toEqual([
      [
        'https://widget.intercom.io/widget/abc',
        'https://player.vimeo.com/video/42',
        'https://cdn.example.net/theme.css',
      ],
    ])

    // Auto-disconnects after 30 s TTL
    await vi.advanceTimersByTimeAsync(30_000)
    expect(disconnectSpy).toHaveBeenCalledTimes(1)

    // Subsequent mutations after disconnect are ignored
    observerCallback!([
      {
        addedNodes: [
          {
            nodeType: 1,
            tagName: 'SCRIPT',
            childElementCount: 0,
            getAttribute: (name: string) =>
              name === 'src' ? 'https://late.example.net/after-ttl.js' : null,
          },
        ],
      },
    ])
    await vi.advanceTimersByTimeAsync(1_000)
    expect(batches).toHaveLength(1)
  })
})
