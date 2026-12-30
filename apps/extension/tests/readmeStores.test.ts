// SPDX-License-Identifier: MIT
import { existsSync, readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const repoRoot = resolve(import.meta.dirname, '../../..')
const readme = readFileSync(resolve(repoRoot, 'README.md'), 'utf-8')

const OFFICIAL_URLS = {
  chrome: 'https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl',
  firefox: 'https://addons.mozilla.org/en-US/firefox/addon/revert247/',
  edge: 'https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno',
}

describe('README browser store links and icons', () => {
  it('links to all three official browser store listings', () => {
    expect(readme).toContain(OFFICIAL_URLS.chrome)
    expect(readme).toContain(OFFICIAL_URLS.firefox)
    expect(readme).toContain(OFFICIAL_URLS.edge)
  })

  it('contains no stale Chrome search URL or under-review placeholders', () => {
    expect(readme).not.toContain('search/revert247')
    expect(readme).not.toMatch(/under review/i)
  })

  it.each(['chrome.svg', 'brave.svg', 'edge.svg', 'firefox.svg'])(
    'ships valid local SVG icon docs/assets/browsers/%s under 4 KB',
    (filename) => {
      const iconPath = resolve(repoRoot, 'docs/assets/browsers', filename)
      expect(existsSync(iconPath)).toBe(true)

      const size = statSync(iconPath).size
      expect(size).toBeGreaterThan(0)
      expect(size).toBeLessThan(4096)

      const svg = readFileSync(iconPath, 'utf-8')
      expect(svg).toMatch(/<svg\b[^>]*>/i)
      expect(svg).toMatch(/\bviewBox\s*=\s*"[^"]+"/i)
      expect(svg).toMatch(/<title>[^<]+<\/title>/i)
    },
  )
})
