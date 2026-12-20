// SPDX-License-Identifier: MIT
import { FINGERPRINT_CATEGORIES } from '@revert247/fingerprints'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

// Simulates an upgrade: the user saved settings BEFORE the 'maps' category existed.
const OLD_ENABLED = FINGERPRINT_CATEGORIES.filter((c) => c !== 'maps')
const state = vi.hoisted(() => ({
  storageLocal: {} as Record<string, unknown>,
  bgSettings: {} as Record<string, unknown>,
}))

vi.mock('webextension-polyfill', () => ({
  default: {
    runtime: {
      sendMessage: vi.fn(async (msg: { type?: string; patch?: Record<string, unknown> }) => {
        if (msg.type === 'REVERT247_GET_SETTINGS') return structuredClone(state.bgSettings)
        if (msg.type === 'REVERT247_SET_SETTINGS') {
          // background.saveSettings: merges patch over its (migrated) cached settings
          state.bgSettings = { ...state.bgSettings, ...structuredClone(msg.patch ?? {}) }
          state.storageLocal.revert247_settings = structuredClone(state.bgSettings)
          return structuredClone(state.bgSettings)
        }
        return undefined
      }),
    },
    storage: {
      local: {
        get: vi.fn(async () => ({ ...state.storageLocal })),
        set: vi.fn(async (items: Record<string, unknown>) => {
          Object.assign(state.storageLocal, structuredClone(items))
        }),
      },
    },
  },
}))

import { useExtensionStore } from '../stores/extension.js'

describe('extension store keeps background-migrated settings (new categories) intact', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    // Raw storage = pre-upgrade copy (no 'maps' in enabled OR known)
    state.storageLocal = {
      revert247_settings: {
        theme: 'light',
        enabledCategories: [...OLD_ENABLED],
        knownCategories: [...OLD_ENABLED],
        ignoredHosts: [],
        enableDeepProbes: false,
        autoRescanSpa: true,
        customFingerprints: [],
      },
    }
    // Background loadSettings() output AFTER migration: 'maps' re-enabled, known = all
    state.bgSettings = {
      theme: 'light',
      enabledCategories: [...FINGERPRINT_CATEGORIES],
      knownCategories: [...FINGERPRINT_CATEGORIES],
      ignoredHosts: [],
      enableDeepProbes: false,
      autoRescanSpa: true,
      customFingerprints: [],
    }
  })

  it('hydrate() keeps categories introduced after the user last saved settings', async () => {
    const store = useExtensionStore()
    await store.hydrate()
    expect(store.settings.enabledCategories).toContain('maps')
  })

  it('toggling one category never permanently drops a newly introduced category', async () => {
    const store = useExtensionStore()
    await store.hydrate()
    // options.vue builds the patch from the store's current view
    const next = store.settings.enabledCategories.filter((c) => c !== 'analytics')
    await store.updateSettings({ enabledCategories: next })
    const persisted = state.storageLocal.revert247_settings as {
      knownCategories: string[]
      enabledCategories: string[]
    }
    expect(persisted.knownCategories).toContain('maps') // marked as "known"...
    expect(persisted.enabledCategories).toContain('maps') // ...so it must be enabled
  })
})
