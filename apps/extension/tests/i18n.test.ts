// SPDX-License-Identifier: MIT
import { FINGERPRINT_CATEGORIES } from '@revert247/fingerprints'
import { describe, expect, it } from 'vitest'
import { translateKey } from '../src/i18n/translate.js'

describe('English UI messages', () => {
  it('resolves all 58 category labels', () => {
    expect(FINGERPRINT_CATEGORIES.length).toBe(58)
    for (const cat of FINGERPRINT_CATEGORIES) {
      const val = translateKey(`categories.${cat}`)
      expect(val).not.toBe(`categories.${cat}`)
    }
    expect(translateKey('categories.message-boards')).toBe('Message Boards')
    expect(translateKey('categories.livestreaming')).toBe('Livestreaming')
    expect(translateKey('categories.segmentation')).toBe('Segmentation')
    expect(translateKey('categories.widgets')).toBe('Widgets')
    expect(translateKey('categories.photo-galleries')).toBe('Photo Galleries')
    expect(translateKey('categories.seo')).toBe('SEO')
    expect(translateKey('categories.wordpress-themes')).toBe('WordPress Themes')
  })

  it('interpolates parameters and falls back cleanly on missing keys', () => {
    expect(translateKey('popup.detectedCount', { count: 7 })).toBe('7 Detected')
    expect(translateKey('options.importedCount', { count: 3 })).toBe('3 imported')
    expect(translateKey('missing.key')).toBe('missing.key')
  })

  it('resolves all popup status messages, nav labels, and options labels', () => {
    const keys = [
      'nav.home',
      'nav.popup',
      'nav.options',
      'nav.privacy',
      'nav.primaryNav',
      'options.uploadCustomLabel',
      'options.customJsonLabel',
      'popup.loading',
      'popup.untitledTab',
      'popup.statusReady',
      'popup.statusWebPreview',
      'popup.statusReachable',
      'popup.statusUnsupported',
      'popup.statusIgnored',
      'popup.statusError',
      'popup.statusScanFailed',
      'popup.siteEnabled',
      'popup.siteDisabled',
      'popup.donatePrompt',
      'popup.toggleTheme',
    ]

    for (const key of keys) {
      const val = translateKey(key)
      expect(val).not.toBe(key)
      expect(val.length).toBeGreaterThan(0)
    }

    expect(translateKey('popup.statusDetected', { count: 4 })).toBe('Detected 4 technologies')
  })
})
