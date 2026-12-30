// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  CHROME_STORE_CTA_LABEL,
  CHROME_WEB_STORE_URL,
  EDGE_ADDONS_URL,
  FIREFOX_ADDONS_URL,
  STORE_LISTINGS,
  getChromeStoreCtaLabel,
  getStoreListing,
} from '../src/utils/storeListings'

const indexVue = readFileSync(resolve(import.meta.dirname, '../pages/index.vue'), 'utf-8')
const navbarVue = readFileSync(resolve(import.meta.dirname, '../components/AppNavbar.vue'), 'utf-8')
const footerVue = readFileSync(resolve(import.meta.dirname, '../components/AppFooter.vue'), 'utf-8')

const EXPECTED_HOSTS: Record<(typeof STORE_LISTINGS)[number]['id'], string> = {
  chrome: 'chromewebstore.google.com',
  brave: 'chromewebstore.google.com',
  edge: 'microsoftedge.microsoft.com',
  firefox: 'addons.mozilla.org',
}

describe('storeListings single source of truth', () => {
  it('marks all four browsers available with valid https URLs on their official store hosts', () => {
    expect(STORE_LISTINGS.map((entry) => entry.id)).toEqual(['chrome', 'brave', 'edge', 'firefox'])

    for (const entry of STORE_LISTINGS) {
      expect(entry.status).toBe('available')
      expect(entry.url).toBeTruthy()
      const parsed = new URL(entry.url!)
      expect(parsed.protocol).toBe('https:')
      expect(parsed.hostname).toBe(EXPECTED_HOSTS[entry.id])
    }

    expect(getStoreListing('chrome').url).toBe(CHROME_WEB_STORE_URL)
    expect(getStoreListing('brave').url).toBe(CHROME_WEB_STORE_URL)
    expect(getStoreListing('edge').url).toBe(EDGE_ADDONS_URL)
    expect(getStoreListing('firefox').url).toBe(FIREFOX_ADDONS_URL)
    expect(CHROME_WEB_STORE_URL).not.toContain('search/revert247')
  })

  it('uses "Add to Chrome" for the direct Chrome Web Store detail URL', () => {
    expect(CHROME_STORE_CTA_LABEL).toBe('Add to Chrome')
    expect(getChromeStoreCtaLabel('https://chromewebstore.google.com/search/revert247?hl=en')).toBe(
      'Get on Chrome Web Store',
    )
  })

  it('keeps index.vue, AppNavbar.vue, and AppFooter.vue reading from storeListings without hard-coded store URLs or under-review placeholders', () => {
    const combined = `${indexVue}\n${navbarVue}\n${footerVue}`

    expect(indexVue).toContain('STORE_LISTINGS')
    expect(indexVue).toContain('~/src/utils/storeListings')
    expect(navbarVue).toContain('~/src/utils/storeListings')
    expect(footerVue).toContain('STORE_LISTINGS')
    expect(footerVue).toContain('~/src/utils/storeListings')

    expect(combined).not.toContain('chromewebstore.google.com')
    expect(combined).not.toContain('microsoftedge.microsoft.com')
    expect(combined).not.toContain('addons.mozilla.org')
    expect(combined).not.toMatch(/under review/i)
    expect(combined).not.toMatch(/coming soon/i)
  })
})
