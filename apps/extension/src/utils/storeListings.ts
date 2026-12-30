// SPDX-License-Identifier: MIT
export type StoreStatus = 'available' | 'review'

export interface StoreListing {
  id: 'chrome' | 'brave' | 'edge' | 'firefox'
  label: string
  cta: string
  ariaLabel: string
  note: string
  status: StoreStatus
  url?: string
}

export const CHROME_WEB_STORE_URL =
  'https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl'

export const EDGE_ADDONS_URL =
  'https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno'

export const FIREFOX_ADDONS_URL = 'https://addons.mozilla.org/en-US/firefox/addon/revert247/'

export const STORE_LISTINGS: StoreListing[] = [
  {
    id: 'chrome',
    label: 'Chrome Web Store',
    cta: 'Add to Chrome',
    ariaLabel: 'Add Revert247 to Chrome from the Chrome Web Store',
    note: 'Install in one click with automatic updates in Chrome.',
    status: 'available',
    url: CHROME_WEB_STORE_URL,
  },
  {
    id: 'brave',
    label: 'Chrome Web Store (works in Brave)',
    cta: 'Add to Brave',
    ariaLabel: 'Add Revert247 to Brave from the Chrome Web Store',
    note: 'Install from the Chrome Web Store — click Add to Brave.',
    status: 'available',
    url: CHROME_WEB_STORE_URL,
  },
  {
    id: 'edge',
    label: 'Microsoft Edge Add-ons',
    cta: 'Get for Edge',
    ariaLabel: 'Get Revert247 from Microsoft Edge Add-ons',
    note: 'One-click install and automatic updates in Microsoft Edge.',
    status: 'available',
    url: EDGE_ADDONS_URL,
  },
  {
    id: 'firefox',
    label: 'Firefox Add-ons',
    cta: 'Add to Firefox',
    ariaLabel: 'Add Revert247 from Firefox Add-ons',
    note: 'Signed persistent build for Firefox 140+ with automatic updates.',
    status: 'available',
    url: FIREFOX_ADDONS_URL,
  },
]

export function getStoreListing(id: StoreListing['id']): StoreListing {
  const found = STORE_LISTINGS.find((entry) => entry.id === id)
  if (!found) {
    throw new Error(`Unknown store listing id: ${id}`)
  }
  return found
}

export function isDirectStoreListingUrl(url?: string): boolean {
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' && parsed.pathname.startsWith('/detail/')
  } catch {
    return false
  }
}

export function getChromeStoreCtaLabel(url: string = CHROME_WEB_STORE_URL): string {
  return isDirectStoreListingUrl(url) ? 'Add to Chrome' : 'Get on Chrome Web Store'
}

export const CHROME_STORE_CTA_LABEL = getChromeStoreCtaLabel()
