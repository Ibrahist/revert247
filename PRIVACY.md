# Privacy Policy

Revert247 is built with a **local-first, zero-telemetry** privacy architecture that makes **zero network calls by default**. The same policy is also built into the extension UI at `/privacy` (`/#/privacy`).

## What Revert247 Does Not Collect

- **Zero telemetry or third-party calls:** Revert247 never sends usage metrics, crash reports, page URLs, or scan results to Revert247 or any external server.
- **Zero remote assets:** All UI fonts (DM Sans WOFF2), icons, stylesheets, and fingerprint databases are bundled locally inside the extension package.
- **Zero remote code execution:** Strict Manifest V3 CSP (`script-src 'self'; object-src 'self';`) forbids `eval()`, `new Function()`, and external scripts.
- **Cookie names only:** When inspecting `document.cookie` or `Set-Cookie` headers, Revert247 records only cookie **names** and immediately discards cookie values (session IDs, auth tokens, and CSRF tokens are never stored; custom cookie fingerprints therefore match cookie names only).

## Opt-in Deep Probes

Deep probes are **disabled by default**. When you explicitly enable them in **Options**, Revert247 makes rate-limited (5-minute cooldown per origin) same-origin `GET /robots.txt` and `GET /wp-json` requests directly to the visited site with `credentials: 'omit'`. No data is sent to Revert247 or any third-party host.

## Local & Session Storage

- **`browser.storage.local`** (stays on your device): stores your UI theme (`dark` or `light`), enabled categories, ignore-list hostnames, opt-in deep probe / SPA rescan settings, and imported custom fingerprints.
- **`browser.storage.session`** (ephemeral in-browser session storage): stores per-tab allowlisted technology response headers (matching known fingerprint header names/prefixes only; `authorization`, `cookie`, and `set-cookie` are excluded, while full main-frame headers stay in memory only), observed cookie **names** (never values), resource URLs, and scan results so detections survive Manifest V3 service worker restarts. Per-tab entries are deleted when the tab closes, when optional host permission is revoked, or when the browser session ends.

## Permissions Explained

| Permission                                       | Purpose                                                                                   | Scope                                                                                           |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `activeTab`                                      | Gives the popup access to the current tab's URL and title when you open Revert247         | Temporary, user-initiated                                                                       |
| `scripting`                                      | Inject the content and main-world global reader into the HTTP/HTTPS pages you visit       | Runs locally; results never leave your device                                                   |
| `storage`                                        | Save local preferences (`storage.local`) and ephemeral per-tab state (`storage.session`)  | Local device only; session state cleared on close                                               |
| `webRequest`                                     | Observe HTTP response headers and cookie names locally when host access is granted        | Local session storage; cleared on tab close/revoke                                              |
| `http://*/*`, `https://*/*` (`host_permissions`) | Lets Revert247 scan HTTP/HTTPS pages automatically and read response headers/cookie names | Granted at install on Chrome/Edge/Brave; user-granted on Firefox. Revocable in browser settings |
