// SPDX-License-Identifier: MIT
import { afterEach, describe, expect, it } from 'vitest'
import { collectGlobalsFromWindow } from '../src/entrypoints/injected.js'

function createFakeElement(opts: {
  id?: string
  attributes?: Record<string, string>
  props?: Record<string, unknown>
  children?: Element[]
}): Element {
  const attrs = Object.entries(opts.attributes ?? {}).map(([name, value]) => ({ name, value }))
  const el: Record<string, unknown> = {
    id: opts.id ?? '',
    children: opts.children ?? [],
    attributes: attrs,
    getAttribute(name: string) {
      return opts.attributes?.[name] ?? null
    },
    ...(opts.props ?? {}),
  }
  return el as unknown as Element
}

describe('MAIN-world framework mount & version detection (injected.ts)', () => {
  const origDocument = globalThis.document

  afterEach(() => {
    Object.defineProperty(globalThis, 'document', {
      value: origDocument,
      configurable: true,
      writable: true,
    })
  })

  it('extracts React version from DevTools hook renderers and detects nested React/Vue/Angular/Preact roots', () => {
    const nestedReact = createFakeElement({ props: { __reactFiber$abc123: {} } })
    const vueRoot = createFakeElement({
      id: 'app',
      props: { __vue_app__: { version: '3.5.13' } },
      children: [nestedReact],
    })
    const ngRoot = createFakeElement({ attributes: { 'ng-version': '19.2.0' } })
    const preactRoot = createFakeElement({ props: { __k: { __v: {} } } })
    const body = createFakeElement({ children: [vueRoot, preactRoot] })

    const fakeDoc = {
      body,
      getElementById(id: string) {
        if (id === 'app') return vueRoot
        return null
      },
      querySelector(sel: string) {
        if (sel === '[ng-version]') return ngRoot
        return null
      },
    }
    Object.defineProperty(globalThis, 'document', {
      value: fakeDoc,
      configurable: true,
      writable: true,
    })

    const fakeWindow = {
      __REACT_DEVTOOLS_GLOBAL_HOOK__: {
        renderers: new Map([[1, { version: '19.1.0' }]]),
      },
    }

    const res = collectGlobalsFromWindow(fakeWindow, [
      '__REACT_FIBER__',
      '__VUE_MOUNT__',
      '__ANGULAR_NG__',
      '__PREACT_MOUNT__',
    ])

    expect(res.__REACT_FIBER__).toBe('19.1.0')
    expect(res.__VUE_MOUNT__).toBe('3.5.13')
    expect(res.__ANGULAR_NG__).toBe('19.2.0')
    expect(res.__PREACT_MOUNT__).toBe(true)
  })

  it('detects Vue SFC data-v- hash attributes without requiring an id attribute', () => {
    const sfcDiv = createFakeElement({ attributes: { 'data-v-7a7a37b1': '' } })
    const body = createFakeElement({ children: [sfcDiv] })
    const fakeDoc = {
      body,
      getElementById: () => null,
      querySelector: () => null,
    }
    Object.defineProperty(globalThis, 'document', {
      value: fakeDoc,
      configurable: true,
      writable: true,
    })

    const res = collectGlobalsFromWindow({}, ['__VUE_MOUNT__'])
    expect(res.__VUE_MOUNT__).toBe(true)
  })
})
