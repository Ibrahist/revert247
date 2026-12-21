// SPDX-License-Identifier: MIT
import { CATEGORY_FINGERPRINT_FILES } from '@revert247/fingerprints'
import { describe, expect, it } from 'vitest'
import { packCategoryFile, unpackCategoryFile } from '../scripts/compact-fingerprints.mjs'

describe('build-time fingerprint compaction', () => {
  it('losslessly packs and unpacks all 58 category fingerprint files identically', () => {
    expect(CATEGORY_FINGERPRINT_FILES).toHaveLength(58)
    for (const file of CATEGORY_FINGERPRINT_FILES) {
      const unpacked = unpackCategoryFile(packCategoryFile(file))
      expect(unpacked).toEqual(file)
    }
  })
})
