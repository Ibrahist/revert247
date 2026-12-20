// SPDX-License-Identifier: MIT
import { detectTechnologies } from '@revert247/detector'
import { describe, expect, it } from 'vitest'
import {
  MAX_GLOBAL_STRING_LENGTH,
  sanitizeMainWorldGlobals,
} from '../src/utils/mainWorldGlobals.js'

const paths = ['__NUXT__', 'jQuery.fn.jquery', '__REACT_FIBER__', 'webpackChunk*']

describe('sanitizeMainWorldGlobals (forged page replies)', () => {
  it('keeps legitimate primitive values for requested paths', () => {
    expect(
      sanitizeMainWorldGlobals(
        { __NUXT__: true, 'jQuery.fn.jquery': '3.7.1', 'webpackChunk*': null },
        paths,
      ),
    ).toEqual({ __NUXT__: true, 'jQuery.fn.jquery': '3.7.1', 'webpackChunk*': null })
  })

  it.each([1, 'x', true, null, undefined, [], [1, 2], () => 1])(
    'returns an empty object for a non-object payload (%s)',
    (payload) => {
      expect(sanitizeMainWorldGlobals(payload, paths)).toEqual({})
    },
  )

  it('drops unrequested keys, objects, arrays, functions and non-finite numbers', () => {
    const out = sanitizeMainWorldGlobals(
      {
        injected: true,
        __NUXT__: { huge: 'x'.repeat(10_000) },
        'jQuery.fn.jquery': ['3.7.1'],
        __REACT_FIBER__: () => 1,
        'webpackChunk*': Number.POSITIVE_INFINITY,
      },
      paths,
    )
    expect(out).toEqual({})
    expect(Object.keys(out)).not.toContain('injected')
  })

  it('truncates long strings and ignores inherited or __proto__ keys', () => {
    const forged = JSON.parse(
      '{"__proto__": {"__NUXT__": true}, "jQuery.fn.jquery": "' + 'a'.repeat(5000) + '"}',
    )
    const out = sanitizeMainWorldGlobals(forged, [...paths, '__proto__'])
    expect(out['jQuery.fn.jquery']).toHaveLength(MAX_GLOBAL_STRING_LENGTH)
    expect(Object.keys(out)).toEqual(['jQuery.fn.jquery'])
    expect(sanitizeMainWorldGlobals(Object.create({ __NUXT__: true }), paths)).toEqual({})
  })
})

describe('detector robustness against a malformed js field', () => {
  it.each([1, 'x', true, 'Symbol(Symbol.iterator)'])('does not throw when js is %s', (js) => {
    expect(() =>
      detectTechnologies({
        url: 'https://example.com/',
        title: '',
        html: '',
        headers: {},
        cookies: {},
        meta: {},
        scripts: [],
        stylesheets: [],
        requests: [],
        css: [],
        js: js as never,
      }),
    ).not.toThrow()
  })
})
