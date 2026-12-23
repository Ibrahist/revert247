// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  CHROME_STORE_CTA_LABEL,
  CHROME_WEB_STORE_URL,
  STORE_LISTINGS,
  getChromeStoreCtaLabel,
  getStoreListing,
} from '../src/utils/storeListings'

const indexVue = readFileSync(resolve(import.meta.dirname, '../pages/index.vue'), 'utf-8')
const navbarVue = readFileSync(resolve(import.meta.dirname, '../components/AppNavbar.vue'), 'utf-8')
const footerVue = readFileSync(resolve(import.meta.dirname, '../components/AppFooter.vue'), 'utf-8')

describe('storeListings single source of truth', () => {
  it('defines Chrome and Brave as available on chromewebstore.google.com and Edge/Firefox under review with no URL', () => {
    expect(STORE_LISTINGS.map((entry) => entry.id)).toEqual(['chrome', 'brave', 'edge', 'firefox'])

    const available = STORE_LISTINGS.filter((entry) => entry.status === 'available')
    const review = STORE_LISTINGS.filter((entry) => entry.status === 'review')

    expect(available.map((entry) => entry.id)).toEqual(['chrome', 'brave'])
    expect(review.map((entry) => entry.id)).toEqual(['edge', 'firefox'])

    for (const entry of available) {
      expect(entry.url).toBeTruthy()
      const parsed = new URL(entry.url!)
      expect(parsed.protocol).toBe('https:')
      expect(parsed.hostname).toBe('chromewebstore.google.com')
    }

    for (const entry of review) {
      expect(entry.url).toBeUndefined()
    }

    expect(getStoreListing('chrome').url).toBe(CHROME_WEB_STORE_URL)
    expect(getStoreListing('brave').url).toBe(CHROME_WEB_STORE_URL)
  })

  it('uses "Get on Chrome Web Store" for search URLs and switches to "Add to Chrome" for direct detail URLs', () => {
    expect(CHROME_STORE_CTA_LABEL).toBe('Get on Chrome Web Store')
    expect(
      getChromeStoreCtaLabel(
        'https://chromewebstore.google.com/detail/revert247/abcdefghijklmnopabcdefghijklmnop',
      ),
    ).toBe('Add to Chrome')
  })

  it('keeps index.vue, AppNavbar.vue, and AppFooter.vue reading from storeListings without hard-coded store URLs or store names', () => {
    expect(indexVue).toContain('STORE_LISTINGS')
    expect(indexVue).toContain('~/src/utils/storeListings')
    expect(indexVue).not.toContain('chromewebstore.google.com')
    expect(indexVue).not.toContain('Microsoft Edge Add-ons')
    expect(indexVue).not.toContain('Firefox Add-ons')

    expect(navbarVue).toContain('~/src/utils/storeListings')
    expect(navbarVue).not.toContain('chromewebstore.google.com')

    expect(footerVue).toContain('STORE_LISTINGS')
    expect(footerVue).toContain('~/src/utils/storeListings')
    expect(footerVue).not.toContain('chromewebstore.google.com')
  })

  it('never renders an anchor link for any review store listing', () => {
    const combinedTemplates = `${indexVue}\n${navbarVue}\n${footerVue}`
    expect(combinedTemplates).not.toContain('microsoftedge.microsoft.com')
    expect(combinedTemplates).not.toContain('addons.mozilla.org')

    // Footer renders anchor tags strictly for available listings with a URL, plain text for review entries
    expect(footerVue).toMatch(/v-if="listing\.status === 'available' && listing\.url"/)

    // Landing page install review cards are built from reviewListings and never link to a store URL
    expect(indexVue).toMatch(/listing\.status === 'review'/)
    expect(indexVue).not.toMatch(/:href="reviewListing\.url"/)
  })
})
