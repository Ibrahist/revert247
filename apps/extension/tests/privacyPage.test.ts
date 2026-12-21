// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { createManifest } from '../scripts/manifest.mjs'
import en from '../src/i18n/en.json' with { type: 'json' }
import { translateKey } from '../src/i18n/translate.js'

const repoRoot = resolve(import.meta.dirname, '../../..')
const privacyMd = readFileSync(resolve(repoRoot, 'PRIVACY.md'), 'utf-8')
const privacyPageVue = readFileSync(resolve(import.meta.dirname, '../pages/privacy.vue'), 'utf-8')
const privacyCopy = Object.values(en.privacy).join('\n')

describe('in-extension Privacy page and PRIVACY.md parity', () => {
  it('documents key privacy guarantees consistently in PRIVACY.md and en.json', () => {
    const sharedFacts: Array<[string, RegExp]> = [
      ['cookie names only', /cookie[\s*]*names[\s*]*only|only cookie[\s*]*names/i],
      ['storage.session', /storage\.session/],
      ['storage.local', /storage\.local/],
      ["credentials: 'omit'", /credentials:\s*'omit'/],
      ['deep probes disabled/off by default', /(disabled|off) by default/i],
      ['same-origin deep probes (/robots.txt and /wp-json)', /\/robots\.txt[\s\S]*\/wp-json/],
      ['zero telemetry / local-first', /zero[\s-]telemetry/i],
    ]

    for (const [label, pattern] of sharedFacts) {
      expect(privacyMd, `PRIVACY.md should mention ${label}`).toMatch(pattern)
      expect(privacyCopy, `en.json privacy.* should mention ${label}`).toMatch(pattern)
    }

    // In-page policy should also document redirect: 'error' for deep probes
    expect(privacyCopy).toContain("redirect: 'error'")
  })

  it('mentions every manifest permission and host_permissions pattern in PRIVACY.md and en.json', () => {
    const targets = ['chrome', 'firefox', 'edge'] as const
    const requiredTokens = new Set<string>()

    for (const target of targets) {
      const manifest = createManifest(target, '1.1.0')
      for (const perm of manifest.permissions) {
        requiredTokens.add(perm)
      }
      for (const hostPerm of manifest.host_permissions) {
        requiredTokens.add(hostPerm)
      }
    }
    requiredTokens.add('host_permissions')

    for (const token of requiredTokens) {
      expect(privacyMd, `PRIVACY.md must document permission "${token}"`).toContain(token)
      expect(privacyCopy, `en.json privacy.* must document permission "${token}"`).toContain(token)
    }
  })

  it('resolves every t("privacy.*") key referenced in pages/privacy.vue', () => {
    const directKeys = [...privacyPageVue.matchAll(/\bt\(\s*['"](privacy\.[^'"]+)['"]/g)].map(
      (m) => m[1],
    )
    const quotedKeys = [...privacyPageVue.matchAll(/['"](privacy\.[a-zA-Z0-9_]+)['"]/g)].map(
      (m) => m[1],
    )
    const allKeys = [...new Set([...directKeys, ...quotedKeys])]

    expect(allKeys.length).toBeGreaterThan(20)
    for (const key of allKeys) {
      const value = translateKey(key)
      expect(value, `Missing i18n key ${key}`).not.toBe(key)
      expect(value.trim().length, `Empty i18n value for ${key}`).toBeGreaterThan(0)
    }
  })

  it('keeps pages/privacy.vue accessible, safe on external links, and free of hard-coded versions', () => {
    const h1Matches = privacyPageVue.match(/<h1\b/g) ?? []
    expect(h1Matches).toHaveLength(1)

    expect(privacyPageVue).toContain("import pkg from '~/package.json'")
    expect(privacyPageVue).not.toMatch(/Extension v\d+\.\d+\.\d+/)

    const blankLinks = [...privacyPageVue.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)]
    expect(blankLinks.length).toBeGreaterThanOrEqual(5)
    for (const [tag] of blankLinks) {
      expect(tag).toContain('rel="noopener noreferrer"')
    }
  })
})
