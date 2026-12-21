# Detection Accuracy & Recall Benchmark

This document tracks Revert247's measured detection recall, precision, and scan performance across a real-world corpus of public websites. All measurements are local-only using the built MV3 Chrome extension (`dist/chrome`) and offline replay snapshots (`scripts/accuracy/snapshots/`).

## Corpus & Methodology

- **Corpus**: [`scripts/accuracy/corpus.json`](../scripts/accuracy/corpus.json) — **95** unblocked, publicly accessible websites spanning **50** of the 52 built-in detection categories, with **720** verified `expected` technology assertions (grounded in observed headers, cookies, scripts, meta tags, DOM, and JS globals), audited `knownExtra` detections, and `forbidden` false-positive guards.
- **Live harness**: [`scripts/accuracy/run.mjs`](../scripts/accuracy/run.mjs) loads `dist/chrome` in headed Chromium via Playwright, navigates each site, captures:
  - **`t = 3 s`**: initial forced scan 3 seconds after `domcontentloaded`;
  - **`t = 20 s (auto)`**: automatic background detection state (`REVERT247_GET_TAB_RESULT`) after scrolling through the page over 20 seconds without user popup action;
  - **`t = 20 s (scan)`**: forced scan at 20 seconds;
  - Privacy-safe offline replay snapshots in `scripts/accuracy/snapshots/<id>.json` (cookie names only, no cookie values, no `Authorization` / `Cookie` / `Set-Cookie` secrets).
- **Offline regression test**: [`packages/detector/tests/accuracy.snapshot.test.ts`](../packages/detector/tests/accuracy.snapshot.test.ts) replays all 95 snapshots offline in CI through `detectTechnologies()`.

---

## Baseline Results (commit `5f352be`, before accuracy fixes)

### Overall Summary

| Measurement                                    | Expected Found | Overall Recall | Infrastructure Recall (6 categories) | Precision | Confirmed False Positives |
| ---------------------------------------------- | -------------- | -------------- | ------------------------------------ | --------- | ------------------------- |
| Live `t = 3 s` (initial scan)                  | 517 / 720      | **71.81%**     | 89.33% (226/253)                     | 97.26%    | 18                        |
| Live `t = 20 s (auto)` (badge / auto-scan)     | 606 / 720      | **84.17%**     | 88.54% (224/253)                     | 98.61%    | 20                        |
| Live `t = 20 s (scan)` (manual rescan)         | 666 / 720      | **92.50%**     | 89.72% (227/253)                     | 98.73%    | 21                        |
| Offline snapshot replay (`detectTechnologies`) | 684 / 720      | **95.00%**     | —                                    | 97.49%    | 21                        |

### Infrastructure Categories Baseline (`t = 20 s auto`)

| Category          | Baseline Recall (`t = 3 s`) | Baseline Recall (`t = 20 s auto`) | Baseline Recall (`t = 20 s scan`) | Precision (`t = 20 s auto`) |
| ----------------- | --------------------------- | --------------------------------- | --------------------------------- | --------------------------- |
| `caching`         | 87/95 (91.6%)               | 85/95 (89.5%)                     | 85/95 (89.5%)                     | 98.9%                       |
| `cdn`             | 86/91 (94.5%)               | 87/91 (95.6%)                     | 89/91 (97.8%)                     | 99.2%                       |
| `hosting`         | 31/39 (79.5%)               | **30/39 (76.9%)**                 | 30/39 (76.9%)                     | 96.8%                       |
| `load-balancers`  | 22/25 (88.0%)               | 21/25 (84.0%)                     | 22/25 (88.0%)                     | 100.0%                      |
| `reverse-proxies` | 37/44 (84.1%)               | 36/44 (81.8%)                     | 37/44 (84.1%)                     | 100.0%                      |
| `web-servers`     | 37/43 (86.0%)               | 36/43 (83.7%)                     | 36/43 (83.7%)                     | 100.0%                      |

### Per-Category Baseline Recall & Precision

| Category                   | `t = 3 s` Recall | `t = 20 s (auto)` Recall | `t = 20 s (scan)` Recall | `t = 20 s (auto)` Precision |
| -------------------------- | ---------------- | ------------------------ | ------------------------ | --------------------------- |
| `ab-testing`               | 5/10 (50.0%)     | 8/10 (80.0%)             | 9/10 (90.0%)             | 100.0%                      |
| `advertising`              | 11/69 (15.9%)    | 41/69 (59.4%)            | 69/69 (100.0%)           | 100.0%                      |
| `analytics`                | 34/94 (36.2%)    | 70/94 (74.5%)            | 87/94 (92.6%)            | 100.0%                      |
| `authentication`           | 1/1 (100.0%)     | 1/1 (100.0%)             | 1/1 (100.0%)             | 100.0%                      |
| `blogs`                    | 20/21 (95.2%)    | 19/21 (90.5%)            | 19/21 (90.5%)            | 90.9%                       |
| `caching`                  | 87/95 (91.6%)    | 85/95 (89.5%)            | 85/95 (89.5%)            | 98.9%                       |
| `cdn`                      | 86/91 (94.5%)    | 87/91 (95.6%)            | 89/91 (97.8%)            | 99.2%                       |
| `cms`                      | 29/30 (96.7%)    | 28/30 (93.3%)            | 28/30 (93.3%)            | 97.0%                       |
| `cookie-compliance`        | 28/34 (82.4%)    | 33/34 (97.1%)            | 34/34 (100.0%)           | 94.4%                       |
| `customer-data-platform`   | 7/14 (50.0%)     | 9/14 (64.3%)             | 11/14 (78.6%)            | 100.0%                      |
| `databases`                | 1/1 (100.0%)     | 1/1 (100.0%)             | 1/1 (100.0%)             | 100.0%                      |
| `development`              | 0/1 (0.0%)       | 0/1 (0.0%)               | 1/1 (100.0%)             | 100.0%                      |
| `digital-asset-management` | 1/1 (100.0%)     | 1/1 (100.0%)             | 1/1 (100.0%)             | 100.0%                      |
| `ecommerce`                | 4/4 (100.0%)     | 4/4 (100.0%)             | 4/4 (100.0%)             | 100.0%                      |
| `feature-management`       | 4/9 (44.4%)      | 6/9 (66.7%)              | 8/9 (88.9%)              | 100.0%                      |
| `form-builders`            | 6/8 (75.0%)      | 8/8 (100.0%)             | 8/8 (100.0%)             | 100.0%                      |
| `hosting`                  | 31/39 (79.5%)    | 30/39 (76.9%)            | 30/39 (76.9%)            | 96.8%                       |
| `iaas`                     | 9/15 (60.0%)     | 10/15 (66.7%)            | 11/15 (73.3%)            | 100.0%                      |
| `issue-trackers`           | 2/6 (33.3%)      | 5/6 (83.3%)              | 6/6 (100.0%)             | 94.1%                       |
| `javascript-frameworks`    | 61/65 (93.8%)    | 61/65 (93.8%)            | 62/65 (95.4%)            | 100.0%                      |
| `javascript-libraries`     | 4/7 (57.1%)      | 5/7 (71.4%)              | 6/7 (85.7%)              | 100.0%                      |
| `live-chat`                | 5/9 (55.6%)      | 8/9 (88.9%)              | 8/9 (88.9%)              | 100.0%                      |
| `load-balancers`           | 22/25 (88.0%)    | 21/25 (84.0%)            | 22/25 (88.0%)            | 100.0%                      |
| `maps`                     | 4/4 (100.0%)     | 4/4 (100.0%)             | 4/4 (100.0%)             | 100.0%                      |
| `marketing-automation`     | 10/21 (47.6%)    | 20/21 (95.2%)            | 20/21 (95.2%)            | 100.0%                      |
| `message-boards`           | 4/4 (100.0%)     | 4/4 (100.0%)             | 4/4 (100.0%)             | 100.0%                      |
| `miscellaneous`            | 29/37 (78.4%)    | 28/37 (75.7%)            | 29/37 (78.4%)            | 99.2%                       |
| `operating-systems`        | 2/3 (66.7%)      | 2/3 (66.7%)              | 2/3 (66.7%)              | 100.0%                      |
| `paas`                     | 23/27 (85.2%)    | 22/27 (81.5%)            | 22/27 (81.5%)            | 100.0%                      |
| `page-builders`            | 2/2 (100.0%)     | 2/2 (100.0%)             | 2/2 (100.0%)             | 100.0%                      |
| `payment-processors`       | 2/3 (66.7%)      | 2/3 (66.7%)              | 2/3 (66.7%)              | 100.0%                      |
| `performance`              | 91/101 (90.1%)   | 91/101 (90.1%)           | 92/101 (91.1%)           | 99.3%                       |
| `personalization`          | 3/5 (60.0%)      | 3/5 (60.0%)              | 4/5 (80.0%)              | 100.0%                      |
| `programming-languages`    | 31/36 (86.1%)    | 29/36 (80.6%)            | 30/36 (83.3%)            | 93.5%                       |
| `reverse-proxies`          | 37/44 (84.1%)    | 36/44 (81.8%)            | 37/44 (84.1%)            | 100.0%                      |
| `rum`                      | 9/19 (47.4%)     | 14/19 (73.7%)            | 18/19 (94.7%)            | 100.0%                      |
| `search-engines`           | 3/3 (100.0%)     | 3/3 (100.0%)             | 3/3 (100.0%)             | 100.0%                      |
| `security`                 | 29/36 (80.6%)    | 34/36 (94.4%)            | 35/36 (97.2%)            | 100.0%                      |
| `static-site-generators`   | 18/19 (94.7%)    | 18/19 (94.7%)            | 18/19 (94.7%)            | 100.0%                      |
| `surveys`                  | 4/10 (40.0%)     | 6/10 (60.0%)             | 10/10 (100.0%)           | 100.0%                      |
| `tag-managers`             | 12/30 (40.0%)    | 23/30 (76.7%)            | 29/30 (96.7%)            | 100.0%                      |
| `tech-stack`               | 3/5 (60.0%)      | 4/5 (80.0%)              | 5/5 (100.0%)             | 98.2%                       |
| `ui-frameworks`            | 9/9 (100.0%)     | 9/9 (100.0%)             | 9/9 (100.0%)             | 88.6%                       |
| `video-players`            | 8/17 (47.1%)     | 15/17 (88.2%)            | 17/17 (100.0%)           | 100.0%                      |
| `web-frameworks`           | 33/36 (91.7%)    | 32/36 (88.9%)            | 32/36 (88.9%)            | 94.7%                       |
| `web-servers`              | 37/43 (86.0%)    | 36/43 (83.7%)            | 36/43 (83.7%)            | 100.0%                      |
| `wordpress-plugins`        | 12/13 (92.3%)    | 12/13 (92.3%)            | 12/13 (92.3%)            | 100.0%                      |

### Verified Baseline Failure Modes

1. **Single-shot async refresh (`background.ts`)**: `scheduleAsyncBadgeRefresh()` ran at most once per URL at +1.2 s, missing 60+ late-loading analytics, advertising, chat, RUM, and video technologies across 18+ sites (`espn-com`, `elementor-com`, `shopify-com`, `intercom-com`, `crisp-chat`, `hubspot-com`, `bbc-com`, `digitalocean-com`, `arstechnica-com`, etc.).
2. **DOM-clobbered `form.action` crash (`content.ts`)**: Pages with `<form><input name="action">` caused `(form as HTMLFormElement).action` to return an `HTMLInputElement` instead of a string, throwing `TypeError: raw.trim is not a function` inside `runWhenIdle` and hanging scans indefinitely on `wordpress.org/news/` and `wpengine.com`.
3. **Missing independent second signals on infrastructure & backend categories**: `Cloudflare Workers` (0/4 via `server-timing: cfWorker`), `Akamai Cache` (0/5 via `akamai-cache-status` / `server-timing: cdn-cache` + `ak_p`), `Caddy` behind proxy (`Via: 1.1 Caddy`), `Varnish` via `Server: Varnish` (`pypi.org`) and Wikimedia `server-timing`/`x-cache`, `Fastly` via `x-timer`, `Nginx` via `x-served`, `Amazon S3` via `x-amz-version-id`/`x-amz-server-side-encryption`, `Azure App Service` via `TiPMix`/`x-ms-routing-name`, `FreeBSD` via `Via`, `Express` via `connect.sid`/`express.sid`, `Segment` via `ajs_anonymous_id`, `MkDocs` classic theme, `Remix` v3 attributes, `Stripe` via `x-stripe-proxy-response`/`stripecdn.com`, and `Zendesk` via `zndsk.com`.
4. **Confirmed baseline false positives (21 across 13 sites)**: standalone weak signals (`confidence: 30` `meta[csrf-token]` firing Laravel on Phoenix, `sessionID` cookie firing Django on Next.js), `[data-theme] .btn` firing daisyUI + Tailwind CSS on Bootstrap sites (`dotnet.microsoft.com`, `postgresql.org`), generic `x-cache-hits: ^\d+` firing Fastly on Varnish (`acquia.com`), `CookieConsent` cookie firing Civic Cookie Control on Cookiebot sites, third-party Cloudinary `/wp-content/uploads/` URLs firing WordPress on `ubuntu.com`, HTML prose links matching `blogspot.com/` / `show_bug.cgi`, `x-turbo-charged-by: LiteSpeed` firing Namecheap Hosting, and overly broad Tailwind utility matching (`tracking-tight`).

### Baseline 5,000-Element Page Performance (`5f352be`)

Measured on a deterministic 5,009-element HTML fixture in headed Chromium (median of 7 warm runs):

- `collectSignals` (`REVERT247_COLLECT_SIGNALS`): **32.4 ms**
- Full scan (`REVERT247_SCAN_TAB` = `collectSignals` + `detectTechnologies`): **55.4 ms**

---

## Post-Fix Results

_To be populated after signal collection, fingerprint second-signal, and detector engine improvements are verified._
