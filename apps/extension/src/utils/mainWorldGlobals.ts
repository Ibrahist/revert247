// SPDX-License-Identifier: MIT

export type MainWorldGlobals = Record<string, string | number | boolean | null>

/** Matches the cap `collectGlobalsFromWindow` applies in the main world. */
export const MAX_GLOBAL_STRING_LENGTH = 64

/**
 * The main-world reply travels over `window.postMessage`, so any script on the page can see the request
 * (including its nonce) and answer first with a forged payload. Treat it as untrusted: keep only the
 * requested paths, only primitive values, and bound string lengths.
 */
export function sanitizeMainWorldGlobals(
  raw: unknown,
  requestedPaths: readonly string[],
): MainWorldGlobals {
  const out: MainWorldGlobals = {}
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out
  const source = raw as Record<string, unknown>
  for (const path of requestedPaths) {
    if (path === '__proto__' || !Object.prototype.hasOwnProperty.call(source, path)) continue
    const value = source[path]
    if (typeof value === 'string') {
      out[path] = value.slice(0, MAX_GLOBAL_STRING_LENGTH)
    } else if (typeof value === 'number') {
      if (Number.isFinite(value)) out[path] = value
    } else if (typeof value === 'boolean' || value === null) {
      out[path] = value
    }
  }
  return out
}
