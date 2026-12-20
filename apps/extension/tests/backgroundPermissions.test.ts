// SPDX-License-Identifier: MIT
import { beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({
  hasHostPerm: false,
  deferPermissionsContains: false,
  resolvePermissionsContains: null as ((granted: boolean) => void) | null,
  onAddedCallbacks: [] as Array<() => void>,
  onRemovedCallbacks: [] as Array<() => void>,
  onTabUpdatedCallbacks: [] as Array<
    (tabId: number, changeInfo: { status?: string; url?: string }, tab?: { url?: string }) => void
  >,
  onTabActivatedCallbacks: [] as Array<(info: { tabId: number }) => void>,
  addHeadersListener: vi.fn(),
  removeHeadersListener: vi.fn(),
  addCompletedListener: vi.fn(),
  removeCompletedListener: vi.fn(),
  executeScript: vi.fn(async () => undefined),
  sendMessage: vi.fn(async () => ({
    url: 'https://auto.example.com/',
    title: 'Auto Scan Site',
    html: '<div id="__nuxt"></div>',
    scripts: ['https://auto.example.com/_nuxt/entry.js'],
    meta: { generator: ['Nuxt 3.16.0'] },
    css: [],
    js: { '__NUXT__.config': true },
    dom: [],
    cookies: {},
    fontSamples: [],
    fontFaces: [],
    colorSamples: [],
  })),
  setBadgeText: vi.fn(async () => undefined),
  setBadgeBackgroundColor: vi.fn(async () => undefined),
  setBadgeTextColor: vi.fn(async () => undefined),
  setTitle: vi.fn(async () => undefined),
}))

vi.mock('webextension-polyfill', () => ({
  default: {
    permissions: {
      contains: vi.fn(() => {
        if (state.deferPermissionsContains) {
          return new Promise<boolean>((resolve) => {
            state.resolvePermissionsContains = resolve
          })
        }
        return Promise.resolve(state.hasHostPerm)
      }),
      onAdded: {
        addListener: vi.fn((cb: () => void) => state.onAddedCallbacks.push(cb)),
      },
      onRemoved: {
        addListener: vi.fn((cb: () => void) => state.onRemovedCallbacks.push(cb)),
      },
    },
    webRequest: {
      onHeadersReceived: {
        addListener: state.addHeadersListener,
        removeListener: state.removeHeadersListener,
      },
      onCompleted: {
        addListener: state.addCompletedListener,
        removeListener: state.removeCompletedListener,
      },
    },
    tabs: {
      get: vi.fn(async (tabId: number) => ({
        id: tabId,
        url: 'https://auto.example.com/',
        title: 'Auto Scan Site',
      })),
      query: vi.fn(async () => []),
      sendMessage: state.sendMessage,
      onUpdated: {
        addListener: vi.fn(
          (
            cb: (
              tabId: number,
              changeInfo: { status?: string; url?: string },
              tab?: { url?: string },
            ) => void,
          ) => state.onTabUpdatedCallbacks.push(cb),
        ),
      },
      onActivated: {
        addListener: vi.fn((cb: (info: { tabId: number }) => void) =>
          state.onTabActivatedCallbacks.push(cb),
        ),
      },
      onRemoved: { addListener: vi.fn() },
    },
    scripting: {
      executeScript: state.executeScript,
    },
    action: {
      setBadgeText: state.setBadgeText,
      setBadgeBackgroundColor: state.setBadgeBackgroundColor,
      setBadgeTextColor: state.setBadgeTextColor,
      setTitle: state.setTitle,
    },
    runtime: {
      onStartup: { addListener: vi.fn() },
      onInstalled: { addListener: vi.fn() },
      onMessage: { addListener: vi.fn() },
      getManifest: vi.fn(() => ({ version: '1.0.0' })),
    },
    storage: {
      local: {
        get: vi.fn(async () => ({})),
        set: vi.fn(async () => undefined),
      },
    },
  },
}))

import { autoScanTab, syncWebRequestObservers } from '../src/entrypoints/background.js'

describe('background webRequest permission gating', () => {
  beforeEach(() => {
    state.hasHostPerm = false
    state.deferPermissionsContains = false
    state.resolvePermissionsContains = null
    state.addHeadersListener.mockClear()
    state.removeHeadersListener.mockClear()
    state.addCompletedListener.mockClear()
    state.removeCompletedListener.mockClear()
    state.executeScript.mockClear()
    state.sendMessage.mockClear()
    state.setBadgeText.mockClear()
    state.setTitle.mockClear()
  })

  it('registers webRequest listeners synchronously at top level before permissions.contains resolves', async () => {
    vi.resetModules()
    state.hasHostPerm = true
    state.deferPermissionsContains = true
    state.addHeadersListener.mockClear()
    state.addCompletedListener.mockClear()

    await import('../src/entrypoints/background.js')

    // Listeners must already be registered synchronously during module evaluation for MV3 wakeup
    expect(state.addHeadersListener).toHaveBeenCalledTimes(1)
    expect(state.addCompletedListener).toHaveBeenCalledTimes(1)

    // Resolving permissions.contains(true) must not duplicate listeners
    state.resolvePermissionsContains?.(true)
    await Promise.resolve()
    expect(state.addHeadersListener).toHaveBeenCalledTimes(1)
    expect(state.addCompletedListener).toHaveBeenCalledTimes(1)
  })

  it('does not attach webRequest listeners when <all_urls> host permission is not granted', async () => {
    const granted = await syncWebRequestObservers()
    expect(granted).toBe(false)
    expect(state.addHeadersListener).not.toHaveBeenCalled()
    expect(state.addCompletedListener).not.toHaveBeenCalled()
  })

  it('registers listeners on grant and unregisters them on revoke without duplicates', async () => {
    state.hasHostPerm = true
    expect(await syncWebRequestObservers()).toBe(true)
    expect(state.addHeadersListener).toHaveBeenCalledTimes(1)
    expect(state.addCompletedListener).toHaveBeenCalledTimes(1)

    // Re-syncing while already registered should not double-register
    expect(await syncWebRequestObservers()).toBe(true)
    expect(state.addHeadersListener).toHaveBeenCalledTimes(1)
    expect(state.addCompletedListener).toHaveBeenCalledTimes(1)

    // Revoking permission removes observers
    state.hasHostPerm = false
    expect(await syncWebRequestObservers()).toBe(false)
    expect(state.removeHeadersListener).toHaveBeenCalledTimes(1)
    expect(state.removeCompletedListener).toHaveBeenCalledTimes(1)
  })

  it('automatically scans pages and shows badge count on pinned icon without clicking', async () => {
    state.hasHostPerm = false
    const skipped = await autoScanTab(42, true)
    expect(skipped).toBeNull()
    expect(state.setBadgeText).not.toHaveBeenCalled()

    state.hasHostPerm = true
    const scanned = await autoScanTab(42, true)
    expect(scanned?.status).toBe('ok')
    expect(scanned?.result?.technologies.length).toBeGreaterThan(0)
    expect(state.setBadgeText).toHaveBeenCalledWith(
      expect.objectContaining({ tabId: 42, text: String(scanned!.result!.technologies.length) }),
    )
    expect(state.setTitle).toHaveBeenCalledWith(
      expect.objectContaining({
        tabId: 42,
        title: expect.stringContaining('detected'),
      }),
    )
  })
})
