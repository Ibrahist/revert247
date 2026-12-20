// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../../..')
const notices = readFileSync(resolve(root, 'THIRD_PARTY_NOTICES.md'), 'utf-8')

describe('THIRD_PARTY_NOTICES.md', () => {
  it.each([
    'DM Sans',
    'SIL Open Font License',
    'bootstrap-icons',
    'webextension-polyfill',
    'react-icons',
    'Simple Icons',
    'Font Awesome',
    'CC BY 4.0',
    'Devicons',
    'Lucide',
    'Vue',
    'Pinia',
    'customBrandIcons',
    'brandMonograms',
  ])('credits %s', (name) => {
    expect(notices).toContain(name)
  })

  it('does not describe fonts that are not shipped', () => {
    expect(notices).not.toMatch(/quicksand/i)
  })

  it('matches the icon sets actually generated into reactIconsData.ts', () => {
    const data = readFileSync(resolve(root, 'apps/extension/src/utils/reactIconsData.ts'), 'utf-8')
    const header = /react-icons \(([^)]+)\)/.exec(data)?.[1] ?? ''
    expect(
      header
        .split(',')
        .map((s) => s.trim())
        .sort(),
    ).toEqual(['di', 'fa6', 'lu', 'si'])
  })
})
