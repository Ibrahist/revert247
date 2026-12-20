// SPDX-License-Identifier: MIT

interface ReadGlobalsRequest {
  source: 'revert247-content'
  type: 'READ_GLOBALS'
  nonce: string
  paths: string[]
}

interface MainWorldWindow extends Window {
  __revert247MainInjected?: boolean
}

function readPropertyPath(
  root: unknown,
  path: string,
): string | number | boolean | null | undefined {
  const segments = path.split('.')
  let current: unknown = root

  for (const segment of segments) {
    if (current === null || current === undefined) return undefined
    const kind = typeof current
    if (kind !== 'object' && kind !== 'function') return undefined

    try {
      current = (current as Record<string, unknown>)[segment]
    } catch {
      return undefined
    }
  }

  if (current === undefined || current === null) return undefined
  if (typeof current === 'string') return current.slice(0, 64)
  if (typeof current === 'number' || typeof current === 'boolean') return current
  if (typeof current === 'function' || typeof current === 'object') return true
  return undefined
}

const VUE_SCOPED_ATTR_RE = /^data-v-[0-9a-f]{6,10}$/i

function collectShallowElements(max = 40): Element[] {
  const seen = new Set<Element>()
  const out: Element[] = []
  const push = (el: Element | null | undefined) => {
    if (!el || seen.has(el) || out.length >= max) return
    seen.add(el)
    out.push(el)
  }

  for (const id of [
    'root',
    '__next',
    'app',
    '__nuxt',
    'react-root',
    '___gatsby',
    'mount',
    'main',
  ]) {
    push(document.getElementById(id))
  }
  push(document.querySelector('[data-v-app], app-root'))
  push(document.body)

  const body = document.body
  if (body) {
    for (const child of Array.from(body.children)) {
      push(child)
      if (out.length >= max) break
      for (const grand of Array.from(child.children)) {
        push(grand)
        if (out.length >= max) break
      }
    }
  }
  return out
}

function detectReactMount(root: unknown): string | boolean {
  try {
    const hook = (
      root as {
        __REACT_DEVTOOLS_GLOBAL_HOOK__?: {
          renderers?: Map<unknown, { version?: unknown }> | { size?: number }
        }
      }
    )?.__REACT_DEVTOOLS_GLOBAL_HOOK__
    const renderers = hook?.renderers
    if (renderers && 'values' in renderers && typeof renderers.values === 'function') {
      for (const renderer of renderers.values()) {
        if (typeof renderer?.version === 'string' && /^\d+(?:\.\d+)+/.test(renderer.version)) {
          return renderer.version.slice(0, 32)
        }
      }
    }
    if (renderers && typeof renderers.size === 'number' && renderers.size > 0) {
      return true
    }
  } catch {
    // Ignore devtools hook access errors
  }

  if (document.querySelector('[data-reactroot], [data-reactid]')) {
    return true
  }

  for (const el of collectShallowElements(40)) {
    try {
      for (const key of Object.keys(el)) {
        if (
          key.startsWith('__reactContainer$') ||
          key.startsWith('__reactFiber$') ||
          key.startsWith('__reactProps$') ||
          key === '_reactRootContainer'
        ) {
          return true
        }
      }
    } catch {
      // Ignore host object property errors
    }
  }
  return false
}

function detectVueMount(root: unknown): string | boolean {
  const elements = collectShallowElements(40)
  for (const el of elements) {
    try {
      const rec = el as unknown as Record<string, unknown>
      const vueApp = rec.__vue_app__ as { version?: unknown } | undefined
      if (vueApp) {
        if (typeof vueApp.version === 'string' && /^\d+(?:\.\d+)+/.test(vueApp.version)) {
          return vueApp.version.slice(0, 32)
        }
        return true
      }
      if (rec.__vue__ || rec.__vueParentComponent) {
        return true
      }
    } catch {
      // Ignore host object property errors
    }
  }

  try {
    if ((root as { __VUE__?: unknown })?.__VUE__ === true) {
      return true
    }
  } catch {
    // Ignore global access errors
  }

  for (const el of elements) {
    try {
      for (const attr of Array.from(el.attributes)) {
        if (VUE_SCOPED_ATTR_RE.test(attr.name) || attr.name === 'data-v-app') {
          return true
        }
      }
    } catch {
      // Ignore attribute access errors
    }
  }
  return false
}

function detectAngularMount(root: unknown): string | boolean {
  const ngEl = document.querySelector('[ng-version]')
  const ngVer = ngEl?.getAttribute('ng-version')?.trim()
  if (ngVer && /^\d+(?:\.\d+)+/.test(ngVer)) {
    return ngVer.slice(0, 32)
  }
  if (ngEl) return true

  try {
    const win = root as {
      getAllAngularRootElements?: unknown
      ng?: { coreTokens?: unknown; probe?: unknown }
    }
    if (typeof win?.getAllAngularRootElements === 'function') return true
    if (win?.ng && (win.ng.coreTokens || win.ng.probe)) return true
  } catch {
    // Ignore global access errors
  }

  for (const el of collectShallowElements(30)) {
    try {
      if ('__ngContext__' in el) return true
    } catch {
      // Ignore host property errors
    }
  }
  return false
}

function detectPreactMount(root: unknown): boolean {
  try {
    if ((root as { __PREACT_DEVTOOLS__?: unknown })?.__PREACT_DEVTOOLS__) {
      return true
    }
  } catch {
    // Ignore global access errors
  }
  for (const el of collectShallowElements(12)) {
    try {
      const rec = el as unknown as Record<string, unknown>
      const k = rec.__k as Record<string, unknown> | undefined
      if (k && typeof k === 'object' && ('__e' in k || '__c' in k || '__v' in k)) {
        return true
      }
    } catch {
      // Ignore host property errors
    }
  }
  return false
}

export function collectGlobalsFromWindow(
  root: unknown,
  paths: string[],
): Record<string, string | number | boolean | null> {
  const globals: Record<string, string | number | boolean | null> = {}
  let rootKeys: string[] | null = null

  const getRootKeys = (): string[] => {
    if (rootKeys !== null) return rootKeys
    try {
      rootKeys = root && typeof root === 'object' ? Object.keys(root) : []
    } catch {
      rootKeys = []
    }
    return rootKeys
  }

  for (const path of paths) {
    if (path === '__REACT_FIBER__') {
      if (typeof document !== 'undefined') {
        const reactHit = detectReactMount(root)
        if (reactHit) globals[path] = reactHit
      }
      continue
    }
    if (path === '__VUE_MOUNT__') {
      if (typeof document !== 'undefined') {
        const vueHit = detectVueMount(root)
        if (vueHit) globals[path] = vueHit
      }
      continue
    }
    if (path === '__ANGULAR_NG__') {
      if (typeof document !== 'undefined') {
        const ngHit = detectAngularMount(root)
        if (ngHit) globals[path] = ngHit
      }
      continue
    }
    if (path === '__PREACT_MOUNT__') {
      if (typeof document !== 'undefined' && detectPreactMount(root)) {
        globals[path] = true
      }
      continue
    }
    if (path === '__NEXT_RSC__') {
      try {
        if (Array.isArray((root as { __next_f?: unknown })?.__next_f)) {
          globals[path] = true
        }
      } catch {
        // Ignore access errors
      }
      continue
    }
    if (path.endsWith('*') && path.length > 1 && !path.includes('.')) {
      const prefix = path.slice(0, -1)
      const matchedKey = getRootKeys().find((k) => k.startsWith(prefix))
      if (matchedKey) {
        const val = readPropertyPath(root, matchedKey)
        if (val !== undefined) {
          globals[path] = val
        }
      }
      continue
    }
    const value = readPropertyPath(root, path)
    if (value !== undefined) {
      globals[path] = value
    }
  }
  return globals
}

function bootstrapMainWorld(): void {
  const win = window as MainWorldWindow
  if (win.__revert247MainInjected) return
  win.__revert247MainInjected = true

  window.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (event.source !== window) return
    const data = event.data as Partial<ReadGlobalsRequest> | null
    if (!data || data.source !== 'revert247-content' || data.type !== 'READ_GLOBALS') return
    if (typeof data.nonce !== 'string' || !Array.isArray(data.paths)) return

    const globals = collectGlobalsFromWindow(window, data.paths)
    window.postMessage(
      {
        source: 'revert247-injected',
        type: 'GLOBALS_RESULT',
        nonce: data.nonce,
        globals,
      },
      '*',
    )
  })

  // Observe SPA navigation via History API in the page's main world
  let lastUrl = window.location.href
  const notifySpaChange = () => {
    const currentUrl = window.location.href
    if (currentUrl === lastUrl) return
    lastUrl = currentUrl
    window.postMessage(
      {
        source: 'revert247-injected',
        type: 'SPA_NAV',
        url: currentUrl,
      },
      '*',
    )
  }

  const origPushState = history.pushState.bind(history)
  history.pushState = (...args: Parameters<History['pushState']>) => {
    origPushState(...args)
    notifySpaChange()
  }

  const origReplaceState = history.replaceState.bind(history)
  history.replaceState = (...args: Parameters<History['replaceState']>) => {
    origReplaceState(...args)
    notifySpaChange()
  }

  window.addEventListener('popstate', notifySpaChange)
  window.addEventListener('hashchange', notifySpaChange)
}

if (typeof window !== 'undefined' && typeof history !== 'undefined') {
  bootstrapMainWorld()
}
