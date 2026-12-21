// SPDX-License-Identifier: MIT
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { detectTechnologies } from '../src/index.js'
import type { ScanSignals } from '../src/types.js'

interface CorpusSite {
  id: string
  url: string
  notes?: string
  expected: string[]
  knownExtra?: string[]
  forbidden?: string[]
}

interface CorpusFile {
  version: string
  sites: CorpusSite[]
}

interface SnapshotFile {
  id: string
  requestedUrl: string
  capturedAt: string
  httpStatus: number
  signals: ScanSignals
}

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(__dirname, '..', '..', '..')
const accuracyDir = resolve(repoRoot, 'scripts', 'accuracy')
const corpusPath = resolve(accuracyDir, 'corpus.json')
const snapshotsDir = resolve(accuracyDir, 'snapshots')

const corpus = JSON.parse(readFileSync(corpusPath, 'utf-8')) as CorpusFile

/**
 * Temporary baseline gaps recorded before signal/fingerprint/engine improvements.
 * Cleared as each fix lands so CI enforces zero regressions.
 */
const KNOWN_BASELINE_MISSES: Record<string, string[]> = {
  'acquia-com': ['Cloudflare Workers'],
  'akamai-com': ['Akamai Cache'],
  'atlassian-com': ['Segment'],
  'calendly-com': ['Segment'],
  'cloud-google-com': ['Google Cloud Platform'],
  'cloudflare-com': ['Cloudflare Workers'],
  'community-nodebb-org': ['Express'],
  'developers-cloudflare-com': ['Cloudflare Workers'],
  'dotnet-microsoft-com': ['Azure App Service'],
  'freebsd-org': ['FreeBSD'],
  'hubspot-com': ['Cloudflare Workers'],
  'iis-net': ['Microsoft IIS'],
  'intercom-com': ['Google Cloud Storage'],
  'learn-microsoft-com': ['Akamai Cache'],
  'litespeedtech-com': ['LiteSpeed Cache'],
  'livechat-com': ['Akamai Cache'],
  'mkdocs-org': ['MkDocs', 'Python'],
  'oracle-com': ['Akamai Cache'],
  'plausible-io': ['Caddy', 'Go'],
  'pypi-org': ['Varnish'],
  'remix-run': ['Remix', 'Three.js'],
  'render-com': ['Amazon S3'],
  'salesforce-com': ['Akamai Cache'],
  'shopify-com': ['Google Cloud Platform'],
  'sphinx-doc-org': ['Nginx'],
  'stripe-com': ['Stripe'],
  'theguardian-com': ['Fastly'],
  'typeform-com': ['Segment'],
  'wikipedia-org': ['Varnish', 'Apache Traffic Server', 'PHP'],
  'zendesk-com': ['Express', 'Zendesk'],
}

const KNOWN_BASELINE_FPS: Record<string, string[]> = {
  'acquia-com': ['Fastly', 'Fastly Cache'],
  'bunny-net': ['Civic Cookie Control'],
  'cloud-google-com': ['Blogger'],
  'community-nodebb-org': ['Tailwind CSS'],
  'digitalocean-com': ['Django', 'Python'],
  'dotnet-microsoft-com': ['daisyUI', 'Tailwind CSS'],
  'elementor-com': ['Civic Cookie Control'],
  'fly-io': ['Laravel', 'PHP'],
  'meta-discourse-org': ['Bugzilla', 'Perl'],
  'postgresql-org': ['daisyUI', 'Tailwind CSS'],
  'tidio-com': ['Civic Cookie Control'],
  'ubuntu-com': ['WordPress', 'PHP', 'WordPress Stack'],
  'wpbeginner-com': ['Namecheap Hosting'],
}

describe('Accuracy corpus snapshot regression suite', () => {
  it('loads all corpus snapshots with privacy-safe signals (no cookie values or auth headers)', () => {
    expect(corpus.sites.length).toBeGreaterThanOrEqual(60)
    for (const site of corpus.sites) {
      const snapPath = resolve(snapshotsDir, `${site.id}.json`)
      expect(existsSync(snapPath), `Missing snapshot for ${site.id}`).toBe(true)
      const snap = JSON.parse(readFileSync(snapPath, 'utf-8')) as SnapshotFile

      // Snapshots must never persist cookie values or sensitive auth headers
      for (const [cookieName, cookieVal] of Object.entries(snap.signals.cookies ?? {})) {
        expect(cookieVal, `Non-empty cookie value for ${site.id}:${cookieName}`).toBe('')
      }
      for (const headerName of Object.keys(snap.signals.headers ?? {})) {
        const lower = headerName.toLowerCase()
        expect(['authorization', 'cookie', 'set-cookie', 'proxy-authorization']).not.toContain(
          lower,
        )
      }
    }
  })

  it('replays all corpus snapshots offline through detectTechnologies without unexpected misses or false positives', () => {
    const unexpectedMisses: string[] = []
    const unexpectedFalsePositives: string[] = []

    let expectedTotal = 0
    let expectedFound = 0
    let detectedTotal = 0
    let confirmedDetected = 0
    let forbiddenHits = 0

    for (const site of corpus.sites) {
      const snap = JSON.parse(
        readFileSync(resolve(snapshotsDir, `${site.id}.json`), 'utf-8'),
      ) as SnapshotFile
      const result = detectTechnologies(snap.signals)
      const detectedNames = new Set(result.technologies.map((t) => t.name))

      const knownMissSet = new Set(KNOWN_BASELINE_MISSES[site.id] ?? [])
      const knownFpSet = new Set(KNOWN_BASELINE_FPS[site.id] ?? [])
      const expectedSet = new Set(site.expected)
      const knownExtraSet = new Set(site.knownExtra ?? [])
      const forbiddenSet = new Set(site.forbidden ?? [])

      for (const expectedTech of expectedSet) {
        expectedTotal++
        if (detectedNames.has(expectedTech)) {
          expectedFound++
        } else if (!knownMissSet.has(expectedTech)) {
          unexpectedMisses.push(`${site.id}: missed "${expectedTech}"`)
        }
      }

      for (const forbiddenTech of forbiddenSet) {
        if (detectedNames.has(forbiddenTech)) {
          forbiddenHits++
          if (!knownFpSet.has(forbiddenTech)) {
            unexpectedFalsePositives.push(`${site.id}: false positive "${forbiddenTech}"`)
          }
        }
      }

      for (const name of detectedNames) {
        detectedTotal++
        if (expectedSet.has(name) || knownExtraSet.has(name)) {
          confirmedDetected++
        }
      }
    }

    if (process.env.ACCURACY_REPORT === '1') {
      const recall = ((expectedFound / expectedTotal) * 100).toFixed(2)
      const precision = ((confirmedDetected / detectedTotal) * 100).toFixed(2)
      console.log(
        `Offline snapshot replay (${corpus.sites.length} sites): recall=${recall}% (${expectedFound}/${expectedTotal}), precision=${precision}% (${confirmedDetected}/${detectedTotal}), forbidden=${forbiddenHits}`,
      )
    }

    expect(unexpectedMisses).toEqual([])
    expect(unexpectedFalsePositives).toEqual([])
  }, 30_000)
})
