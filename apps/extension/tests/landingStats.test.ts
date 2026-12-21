// SPDX-License-Identifier: MIT
import {
  CATEGORY_FINGERPRINT_FILES,
  FINGERPRINT_CATEGORIES,
  getFingerprints,
} from '@revert247/fingerprints'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { REACT_ICONS } from '../src/utils/reactIconsData'

const repoRoot = resolve(import.meta.dirname, '../../..')
const indexVue = readFileSync(resolve(import.meta.dirname, '../pages/index.vue'), 'utf-8')
const footerVue = readFileSync(resolve(import.meta.dirname, '../components/AppFooter.vue'), 'utf-8')
const noticesMd = readFileSync(resolve(repoRoot, 'THIRD_PARTY_NOTICES.md'), 'utf-8')

describe('landing page counts and accuracy', () => {
  it('does not contain stale hard-coded icon, probe size, or header count literals', () => {
    expect(indexVue).not.toMatch(/\b419\b/)
    expect(indexVue).not.toContain('2.9 KB')
    expect(indexVue).not.toContain('55+')
    expect(indexVue).not.toMatch(/\b52 categories and 868 signatures\b/i)
  })

  it('derives category, signature, and icon counts dynamically from package data', () => {
    expect(indexVue).toContain('FINGERPRINT_CATEGORIES.length')
    expect(indexVue).toContain('getFingerprints().length')
    expect(indexVue).toContain('Object.keys(REACT_ICONS).length')
    expect(indexVue).toContain('{{ totalCategories }}')
    expect(indexVue).toContain('{{ totalTechnologies }}')
    expect(indexVue).toContain('{{ totalReactIcons }}')

    const totalFromFiles = CATEGORY_FINGERPRINT_FILES.reduce(
      (sum, file) => sum + file.technologies.length,
      0,
    )
    expect(FINGERPRINT_CATEGORIES.length).toBe(CATEGORY_FINGERPRINT_FILES.length)
    expect(getFingerprints().length).toBe(totalFromFiles)
    expect(Object.keys(REACT_ICONS).length).toBeGreaterThanOrEqual(471)
  })

  it('keeps the footer font license notice aligned with THIRD_PARTY_NOTICES.md', () => {
    expect(footerVue).toContain('SIL OFL 1.1')
    expect(noticesMd).toContain('DM Sans')
    expect(noticesMd).toContain('SIL Open Font License, Version 1.1')
  })
})
