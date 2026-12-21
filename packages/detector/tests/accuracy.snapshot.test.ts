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
const KNOWN_BASELINE_MISSES: Record<string, string[]> = {}

const KNOWN_BASELINE_FPS: Record<string, string[]> = {}

describe('Accuracy corpus snapshot regression suite', () => {
  it('loads all corpus snapshots with privacy-safe signals (no cookie values or auth headers)', () => {
    expect(corpus.sites.length).toBeGreaterThanOrEqual(60)
    for (const site of corpus.sites) {
      const snapPath = resolve(snapshotsDir, `${site.id}.json`)
      expect(existsSync(snapPath), `Missing snapshot for ${site.id}`).toBe(true)
      const rawSnap = readFileSync(snapPath, 'utf-8')
      expect(rawSnap, `Token-shaped string found in ${site.id}`).not.toMatch(
        /\b(?:[ps]k\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+|[srp]k_(?:live|test)_[A-Za-z0-9]{16,}|AIza[0-9A-Za-z_-]{35}|AKIA[0-9A-Z]{16}|(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}|phc_[A-Za-z0-9]{20,})/,
      )
      const snap = JSON.parse(rawSnap) as SnapshotFile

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
