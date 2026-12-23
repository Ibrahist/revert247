// SPDX-License-Identifier: MIT
export type StoreStatus = 'available' | 'review'

export interface StoreListing {
  id: 'chrome' | 'brave' | 'edge' | 'firefox'
  label: string
  status: StoreStatus
  url?: string
}

// TODO: replace with the direct listing URL (https://chromewebstore.google.com/detail/<name>/<id>) once known, so "Add to Chrome" opens the listing page directly.
export const CHROME_WEB_STORE_URL = 'https://chromewebstore.google.com/search/revert247?hl=en'

export const STORE_LISTINGS: StoreListing[] = [
  { id: 'chrome', label: 'Chrome Web Store', status: 'available', url: CHROME_WEB_STORE_URL },
  {
    id: 'brave',
    label: 'Chrome Web Store (works in Brave)',
    status: 'available',
    url: CHROME_WEB_STORE_URL,
  },
  { id: 'edge', label: 'Microsoft Edge Add-ons', status: 'review' },
  { id: 'firefox', label: 'Firefox Add-ons', status: 'review' },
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
