// SPDX-License-Identifier: MIT
import { FINGERPRINT_CATEGORIES, type CategoryId } from '@revert247/fingerprints'
import { describe, expect, it } from 'vitest'
import { translateKey } from '../src/i18n/translate.js'
import { sortCategoriesForDisplay } from '../src/utils/categories.js'

describe('sortCategoriesForDisplay', () => {
  it('places Tech Stack first and sorts all remaining categories alphabetically', () => {
    const sample: CategoryId[] = [
      'web-servers',
      'analytics',
      'tech-stack',
      'static-site-generators',
      'feature-management',
      'issue-trackers',
      'advertising',
      'rum',
    ]

    const sorted = sortCategoriesForDisplay(
      sample,
      (id) => id,
      (id) => translateKey(`categories.${id}`),
    )

    expect(sorted).toEqual([
      'tech-stack',
      'advertising',
      'analytics',
      'feature-management',
      'issue-trackers',
      'rum',
      'static-site-generators',
      'web-servers',
    ])
  })

  it('orders all 58 categories with tech-stack first followed by A-Z labels', () => {
    const sorted = sortCategoriesForDisplay(
      FINGERPRINT_CATEGORIES,
      (id) => id,
      (id) => translateKey(`categories.${id}`),
    )

    expect(sorted[0]).toBe('tech-stack')
    const restLabels = sorted.slice(1).map((id) => translateKey(`categories.${id}`))
    const expectedLabels = [...restLabels].sort((a, b) =>
      a.localeCompare(b, 'en', { sensitivity: 'base' }),
    )
    expect(restLabels).toEqual(expectedLabels)
    expect(restLabels.indexOf('Message Boards')).toBe(
      restLabels.indexOf('Marketing Automation') + 1,
    )
    expect(restLabels).toContain('Livestreaming')
    expect(restLabels).toContain('Segmentation')
    expect(restLabels).toContain('Widgets')
    expect(restLabels).toContain('Photo Galleries')
    expect(restLabels).toContain('SEO')
    expect(restLabels).toContain('WordPress Themes')
  })
})
