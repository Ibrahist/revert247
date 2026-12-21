// SPDX-License-Identifier: MIT
import { FINGERPRINT_CATEGORIES } from '@revert247/fingerprints'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({
  hasHostPerm: true,
  hasSessionStorage: true,
  storageLocal: {} as Record<string, unknown>,
  storageSession: {} as Record<string, unknown>,
  onHeadersListeners: [] as Array<(details: unknown) => void>,
  onCompletedListeners: [] as Array<(details: unknown) => void>,
  onTabRemovedListeners: [] as Array<(tabId: number) => void>,
  onMessageListener: null as
    ((msg: unknown, sender: unknown) => Promise<unknown> | undefined) | null,
  tabsGet: vi.fn(),
  tabsSendMessage: vi.fn(),
}))

function createStorageMock(backing: () => Record<string, unknown>) {
  return {
    get: vi.fn(async (keys?: string | string[] | null) => {
      const store = backing()
      if (keys === undefined || keys === null) {
        return { ...store }
      }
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
      for (const k of list) {
        delete store[k]
      }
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
      getManifest: vi.fn(() => ({ version: '1.0.0' })),
    },
    get storage() {
      return {
        local: createStorageMock(() => state.storageLocal),
        ...(state.hasSessionStorage
          ? { session: createStorageMock(() => state.storageSession) }
          : {}),
      }
    },
  },
}))

const EMPTY_CONTENT_RESPONSE = {
  url: 'https://app.example.com/',
  title: 'Django App',
  html: '<html><body>Hello</body></html>',
  cookies: {},
  scripts: [],
  stylesheets: [],
  meta: {},
  dom: [],
  js: {},
  css: [],
  fontSamples: [],
  fontFaces: [],
  colorSamples: [],
}

describe('background session persistence across service worker restarts', () => {
  beforeEach(() => {
    vi.resetModules()
    state.hasHostPerm = true
    state.hasSessionStorage = true
    state.storageLocal = {}
    state.storageSession = {}
    state.onHeadersListeners = []
    state.onCompletedListeners = []
    state.onTabRemovedListeners = []
    state.onMessageListener = null
    state.tabsGet.mockReset().mockResolvedValue({ id: 7, url: 'https://app.example.com/' })
    state.tabsSendMessage.mockReset().mockResolvedValue(EMPTY_CONTENT_RESPONSE)
  })

  it('retains header and cookie detections and cached tab results after service worker restart', async () => {
    const firstWorker = await import('../src/entrypoints/background.js')
    await firstWorker.syncWebRequestObservers()

    expect(state.onHeadersListeners.length).toBeGreaterThan(0)
    state.onHeadersListeners[0]!({
      tabId: 7,
      type: 'main_frame',
      url: 'https://app.example.com/',
      responseHeaders: [
        { name: 'Server', value: 'nginx/1.26.2' },
        { name: 'X-User-Private-Token', value: 'private-val-999' },
        { name: 'Set-Cookie', value: 'csrftoken=secret123; Path=/; HttpOnly' },
      ],
    })

    // Allow fire-and-forget session persistence to flush
    await Promise.resolve()

    // Cookie values and non-tech main_frame headers must never be persisted to storage.session
    expect(JSON.stringify(state.storageSession)).not.toContain('secret123')
    expect(JSON.stringify(state.storageSession)).not.toContain('private-val-999')
    expect(
      (state.storageSession.revert247_tab_buffer_7 as { cookies?: Record<string, string> })
        ?.cookies,
    ).toEqual({ csrftoken: '' })

    const initialScan = (await state.onMessageListener!(
      { type: 'REVERT247_SCAN_TAB', tabId: 7, force: true },
      {},
    )) as { status: string; result?: { technologies: Array<{ name: string }> } }

    expect(initialScan.status).toBe('ok')
    expect(initialScan.result?.technologies.map((t) => t.name)).toEqual(
      expect.arrayContaining(['Nginx', 'Django']),
    )

    // Simulate MV3 service worker suspension and cold restart
    vi.resetModules()
    state.onHeadersListeners = []
    state.onCompletedListeners = []
    state.onTabRemovedListeners = []
    state.onMessageListener = null

    await import('../src/entrypoints/background.js')

    // Cached result should still be retrievable via REVERT247_GET_TAB_RESULT
    const storedResult = (await state.onMessageListener!(
      { type: 'REVERT247_GET_TAB_RESULT', tabId: 7 },
      {},
    )) as { status: string; result?: { technologies: Array<{ name: string }> } }
    expect(storedResult.status).toBe('ok')
    expect(storedResult.result?.technologies.map((t) => t.name)).toEqual(
      expect.arrayContaining(['Nginx', 'Django']),
    )

    // Force rescan without reloading the page (no new onHeadersReceived event)
    const rescan = (await state.onMessageListener!(
      { type: 'REVERT247_SCAN_TAB', tabId: 7, force: true },
      {},
    )) as { status: string; result?: { technologies: Array<{ name: string }> } }

    expect(rescan.status).toBe('ok')
    expect(rescan.result?.technologies.map((t) => t.name)).toEqual(
      expect.arrayContaining(['Nginx', 'Django']),
    )

    // Closing the tab deletes persisted buffer and result from storage.session
    state.onTabRemovedListeners[0]!(7)
    await Promise.resolve()
    expect(Object.keys(state.storageSession)).toHaveLength(0)
  })

  it('persists headers used by custom fingerprints so they survive a service worker restart', async () => {
    state.storageLocal.revert247_settings = {
      customFingerprints: [
        {
          name: 'AcmeEdge',
          categories: ['cdn'],
          website: 'https://acme.example.com',
          icon: 'generic.svg',
          headers: { 'x-acme-edge': 'yes' },
        },
      ],
    }
    const worker = await import('../src/entrypoints/background.js')
    await worker.syncWebRequestObservers()
    state.onHeadersListeners[0]!({
      tabId: 7,
      type: 'main_frame',
      url: 'https://app.example.com/',
      responseHeaders: [
        { name: 'X-Acme-Edge', value: 'yes' },
        { name: 'X-Other-Private', value: 'private-val-123' },
      ],
    })
    await new Promise((r) => setTimeout(r, 10))

    const persisted = JSON.stringify(state.storageSession)
    expect(persisted).toContain('x-acme-edge')
    expect(persisted).not.toContain('private-val-123')
  })

  it('clears persisted tab buffers when host permission is revoked', async () => {
    const worker = await import('../src/entrypoints/background.js')
    await worker.syncWebRequestObservers()

    state.onHeadersListeners[0]!({
      tabId: 9,
      type: 'main_frame',
      url: 'https://app.example.com/',
      responseHeaders: [{ name: 'Server', value: 'nginx/1.26.2' }],
    })
    await Promise.resolve()
    expect(Object.keys(state.storageSession).length).toBeGreaterThan(0)

    state.hasHostPerm = false
    await worker.syncWebRequestObservers()
    await Promise.resolve()
    expect(Object.keys(state.storageSession)).toHaveLength(0)
  })

  it('falls back cleanly to in-memory storage when storage.session is unavailable', async () => {
    state.hasSessionStorage = false
    const worker = await import('../src/entrypoints/background.js')
    await worker.syncWebRequestObservers()

    state.onHeadersListeners[0]!({
      tabId: 7,
      type: 'main_frame',
      url: 'https://app.example.com/',
      responseHeaders: [{ name: 'Server', value: 'nginx/1.26.2' }],
    })

    const scan = (await state.onMessageListener!(
      { type: 'REVERT247_SCAN_TAB', tabId: 7, force: true },
      {},
    )) as { status: string; result?: { technologies: Array<{ name: string }> } }

    expect(scan.status).toBe('ok')
    expect(scan.result?.technologies.map((t) => t.name)).toContain('Nginx')
  })

  it('merges distinct same-origin XHR server and fingerprint headers without overwriting main_frame CDN headers', async () => {
    const worker = await import('../src/entrypoints/background.js')
    await worker.syncWebRequestObservers()

    state.onHeadersListeners[0]!({
      tabId: 7,
      type: 'main_frame',
      url: 'https://app.example.com/',
      responseHeaders: [
        { name: 'Server', value: 'cloudflare' },
        { name: 'CF-Ray', value: '9a00001-IAD' },
      ],
    })

    // Same-origin API XHR exposes origin backend headers (including a derived fingerprint header)
    state.onHeadersListeners[0]!({
      tabId: 7,
      type: 'xmlhttprequest',
      url: 'https://app.example.com/api/status',
      responseHeaders: [
        { name: 'Server', value: 'uvicorn' },
        { name: 'X-Debug-Token', value: 'abc123' },
      ],
    })

    // Cross-origin XHR must be ignored so third-party servers do not pollute tab detections
    state.onHeadersListeners[0]!({
      tabId: 7,
      type: 'xmlhttprequest',
      url: 'https://thirdparty.example.net/widget',
      responseHeaders: [{ name: 'Server', value: 'Apache/2.4.58' }],
    })

    const scan = (await state.onMessageListener!(
      { type: 'REVERT247_SCAN_TAB', tabId: 7, force: true },
      {},
    )) as { status: string; result?: { technologies: Array<{ name: string }> } }

    const names = scan.result?.technologies.map((t) => t.name) ?? []
    expect(scan.status).toBe('ok')
    expect(names).toEqual(expect.arrayContaining(['Cloudflare', 'Uvicorn', 'Symfony']))
    expect(names).not.toContain('Apache HTTP Server')
    expect(names).not.toContain('Cloudflare Pages')
  })

  it('auto-enables newly added categories (livestreaming, segmentation, widgets, photo-galleries, seo, wordpress-themes) on upgrade from saved settings', async () => {
    const newCats = [
      'livestreaming',
      'segmentation',
      'widgets',
      'photo-galleries',
      'seo',
      'wordpress-themes',
    ]
    const previousSaved = FINGERPRINT_CATEGORIES.filter((c) => !newCats.includes(c))
    state.storageLocal = {
      revert247_settings: {
        enabledCategories: previousSaved,
        knownCategories: previousSaved,
      },
    }

    await import('../src/entrypoints/background.js')
    const loaded = (await state.onMessageListener!({ type: 'REVERT247_GET_SETTINGS' }, {})) as {
      enabledCategories: string[]
      knownCategories: string[]
    }

    expect(loaded.enabledCategories).toEqual(expect.arrayContaining(newCats))
    expect(loaded.knownCategories).toEqual(expect.arrayContaining(newCats))
    expect(loaded.enabledCategories).toHaveLength(58)
  })
})
