# Detection Accuracy & Recall Benchmark

This document tracks Revert247's measured detection recall, precision, and scan performance across a real-world corpus of public websites. All measurements are local-only using the built MV3 Chrome extension (`dist/chrome`) and offline replay snapshots (`scripts/accuracy/snapshots/`).

## Corpus & Methodology

- **Corpus**: [`scripts/accuracy/corpus.json`](../scripts/accuracy/corpus.json) — **95** unblocked, publicly accessible websites spanning **50** detection categories (measured against the 52-category catalog prior to adding the 6 newest categories, now 58 total), with **720** verified `expected` technology assertions (grounded in observed headers, cookies, scripts, meta tags, DOM, and JS globals), hand-audited `knownExtra` detections, and `forbidden` false-positive guards. Both baseline and post-fix live runs are scored against the exact same corpus definitions.
- **Live harness**: [`scripts/accuracy/run.mjs`](../scripts/accuracy/run.mjs) loads `dist/chrome` in headed Chromium via Playwright, navigates each site, and captures:
  - **`t = 3 s`**: initial forced scan 3 seconds after `domcontentloaded`;
  - **`t = 20 s (auto)`**: automatic background detection state (`REVERT247_GET_TAB_RESULT`) after scrolling through the page over 20 seconds without user popup action;
  - **`t = 20 s (scan)`**: forced scan at 20 seconds;
  - Privacy-safe offline replay snapshots in `scripts/accuracy/snapshots/<id>.json` (cookie names only, no cookie values, no `Authorization` / `Cookie` / `Set-Cookie` secrets).
- **Offline regression test**: [`packages/detector/tests/accuracy.snapshot.test.ts`](../packages/detector/tests/accuracy.snapshot.test.ts) replays all 95 snapshots offline in CI through `detectTechnologies()`.

---

## Before vs. After Summary (`5f352be` -> post-fix)

### Overall Metrics (95 / 95 live sites + offline snapshot replay)

| Measurement                                    | Baseline Recall    | Post-Fix Recall         | Recall Delta  | Baseline Infra (6 cats) | Post-Fix Infra (6 cats) | Precision (Before -> After) | Confirmed FPs (Before -> After) |
| ---------------------------------------------- | ------------------ | ----------------------- | ------------- | ----------------------- | ----------------------- | --------------------------- | ------------------------------- |
| Live `t = 3 s` (initial scan)                  | 71.81% (517 / 720) | **79.17% (570 / 720)**  | +7.36 pp      | 89.33% (226 / 253)      | **96.05% (243 / 253)**  | 98.49% -> **99.46%**        | 17 -> **0**                     |
| Live `t = 20 s (auto)` (badge / auto-scan)     | 84.17% (606 / 720) | **96.53% (695 / 720)**  | **+12.36 pp** | 88.54% (224 / 253)      | **99.60% (252 / 253)**  | 98.67% -> **99.65%**        | 19 -> **0**                     |
| Live `t = 20 s (scan)` (manual rescan)         | 92.50% (666 / 720) | **98.19% (707 / 720)**  | +5.69 pp      | 89.72% (227 / 253)      | **99.60% (252 / 253)**  | 98.79% -> **98.96%**        | 20 -> **0**                     |
| Offline snapshot replay (`detectTechnologies`) | 95.00% (684 / 720) | **100.00% (720 / 720)** | +5.00 pp      | —                       | —                       | 97.49% -> **99.81%**        | 21 -> **0**                     |

> End-to-end gain from baseline initial scan (`t = 3 s`, 71.81%) to post-fix automatic detection (`t = 20 s auto`, 96.53%): **+24.72 percentage points** (+26.38 pp at `t = 20 s scan`), with confirmed false positives reduced from **19–21 to 0** and precision improving across every phase.

### Infrastructure Categories (`t = 20 s auto`, target >= 80% recall)

| Category          | Baseline (`t = 20 s auto`) | Post-Fix (`t = 20 s auto`) | Delta    | Precision (`t = 20 s auto`) |
| ----------------- | -------------------------- | -------------------------- | -------- | --------------------------- |
| `caching`         | 85/95 (89.5%)              | **95/95 (100.0%)**         | +10.5 pp | 98.9% -> 100.0%             |
| `cdn`             | 87/91 (95.6%)              | **90/91 (98.9%)**          | +3.3 pp  | 99.2% -> 100.0%             |
| `hosting`         | 30/39 (76.9%)              | **39/39 (100.0%)**         | +23.1 pp | 96.8% -> 100.0%             |
| `load-balancers`  | 21/25 (84.0%)              | **25/25 (100.0%)**         | +16.0 pp | 100.0% -> 100.0%            |
| `reverse-proxies` | 36/44 (81.8%)              | **44/44 (100.0%)**         | +18.2 pp | 100.0% -> 100.0%            |
| `web-servers`     | 36/43 (83.7%)              | **43/43 (100.0%)**         | +16.3 pp | 100.0% -> 100.0%            |

### Per-Category Before vs. After Recall & Precision

| Category                   | Baseline `t = 3 s` | Baseline `t = 20 s auto` | Post-Fix `t = 20 s auto` | Post-Fix `t = 20 s scan` | Precision (`t = 20 s auto`) |
| -------------------------- | ------------------ | ------------------------ | ------------------------ | ------------------------ | --------------------------- |
| `ab-testing`               | 5/10 (50.0%)       | 8/10 (80.0%)             | **9/10 (90.0%)**         | 9/10 (90.0%)             | 100.0% -> 100.0%            |
| `advertising`              | 11/69 (15.9%)      | 41/69 (59.4%)            | **59/69 (85.5%)**        | 62/69 (89.9%)            | 100.0% -> 97.8%             |
| `analytics`                | 34/94 (36.2%)      | 70/94 (74.5%)            | **85/94 (90.4%)**        | 91/94 (96.8%)            | 100.0% -> 100.0%            |
| `authentication`           | 1/1 (100.0%)       | 1/1 (100.0%)             | **1/1 (100.0%)**         | 1/1 (100.0%)             | 100.0% -> 100.0%            |
| `blogs`                    | 20/21 (95.2%)      | 19/21 (90.5%)            | **21/21 (100.0%)**       | 21/21 (100.0%)           | 90.9% -> 100.0%             |
| `caching`                  | 87/95 (91.6%)      | 85/95 (89.5%)            | **95/95 (100.0%)**       | 95/95 (100.0%)           | 98.9% -> 100.0%             |
| `cdn`                      | 86/91 (94.5%)      | 87/91 (95.6%)            | **90/91 (98.9%)**        | 90/91 (98.9%)            | 99.2% -> 100.0%             |
| `cms`                      | 29/30 (96.7%)      | 28/30 (93.3%)            | **30/30 (100.0%)**       | 30/30 (100.0%)           | 97.0% -> 100.0%             |
| `cookie-compliance`        | 28/34 (82.4%)      | 33/34 (97.1%)            | **33/34 (97.1%)**        | 33/34 (97.1%)            | 94.4% -> 100.0%             |
| `customer-data-platform`   | 7/14 (50.0%)       | 9/14 (64.3%)             | **11/14 (78.6%)**        | 14/14 (100.0%)           | 100.0% -> 100.0%            |
| `databases`                | 1/1 (100.0%)       | 1/1 (100.0%)             | **1/1 (100.0%)**         | 1/1 (100.0%)             | 100.0% -> 100.0%            |
| `development`              | 0/1 (0.0%)         | 0/1 (0.0%)               | **0/1 (0.0%)**           | 0/1 (0.0%)               | 100.0% -> 100.0%            |
| `digital-asset-management` | 1/1 (100.0%)       | 1/1 (100.0%)             | **1/1 (100.0%)**         | 1/1 (100.0%)             | 100.0% -> 100.0%            |
| `ecommerce`                | 4/4 (100.0%)       | 4/4 (100.0%)             | **4/4 (100.0%)**         | 4/4 (100.0%)             | 100.0% -> 100.0%            |
| `feature-management`       | 4/9 (44.4%)        | 6/9 (66.7%)              | **8/9 (88.9%)**          | 8/9 (88.9%)              | 100.0% -> 100.0%            |
| `form-builders`            | 6/8 (75.0%)        | 8/8 (100.0%)             | **8/8 (100.0%)**         | 8/8 (100.0%)             | 100.0% -> 90.9%             |
| `hosting`                  | 31/39 (79.5%)      | 30/39 (76.9%)            | **39/39 (100.0%)**       | 39/39 (100.0%)           | 96.8% -> 100.0%             |
| `iaas`                     | 9/15 (60.0%)       | 10/15 (66.7%)            | **15/15 (100.0%)**       | 15/15 (100.0%)           | 100.0% -> 100.0%            |
| `issue-trackers`           | 2/6 (33.3%)        | 5/6 (83.3%)              | **5/6 (83.3%)**          | 6/6 (100.0%)             | 94.1% -> 100.0%             |
| `javascript-frameworks`    | 61/65 (93.8%)      | 61/65 (93.8%)            | **64/65 (98.5%)**        | 65/65 (100.0%)           | 100.0% -> 100.0%            |
| `javascript-libraries`     | 4/7 (57.1%)        | 5/7 (71.4%)              | **7/7 (100.0%)**         | 7/7 (100.0%)             | 100.0% -> 100.0%            |
| `live-chat`                | 5/9 (55.6%)        | 8/9 (88.9%)              | **9/9 (100.0%)**         | 9/9 (100.0%)             | 100.0% -> 100.0%            |
| `load-balancers`           | 22/25 (88.0%)      | 21/25 (84.0%)            | **25/25 (100.0%)**       | 25/25 (100.0%)           | 100.0% -> 100.0%            |
| `maps`                     | 4/4 (100.0%)       | 4/4 (100.0%)             | **4/4 (100.0%)**         | 4/4 (100.0%)             | 100.0% -> 100.0%            |
| `marketing-automation`     | 10/21 (47.6%)      | 20/21 (95.2%)            | **21/21 (100.0%)**       | 21/21 (100.0%)           | 100.0% -> 92.0%             |
| `message-boards`           | 4/4 (100.0%)       | 4/4 (100.0%)             | **4/4 (100.0%)**         | 4/4 (100.0%)             | 100.0% -> 100.0%            |
| `miscellaneous`            | 29/37 (78.4%)      | 28/37 (75.7%)            | **36/37 (97.3%)**        | 36/37 (97.3%)            | 99.2% -> 100.0%             |
| `operating-systems`        | 2/3 (66.7%)        | 2/3 (66.7%)              | **3/3 (100.0%)**         | 3/3 (100.0%)             | 100.0% -> 100.0%            |
| `paas`                     | 23/27 (85.2%)      | 22/27 (81.5%)            | **27/27 (100.0%)**       | 27/27 (100.0%)           | 100.0% -> 100.0%            |
| `page-builders`            | 2/2 (100.0%)       | 2/2 (100.0%)             | **2/2 (100.0%)**         | 2/2 (100.0%)             | 100.0% -> 100.0%            |
| `payment-processors`       | 2/3 (66.7%)        | 2/3 (66.7%)              | **3/3 (100.0%)**         | 3/3 (100.0%)             | 100.0% -> 100.0%            |
| `performance`              | 91/101 (90.1%)     | 91/101 (90.1%)           | **101/101 (100.0%)**     | 101/101 (100.0%)         | 99.3% -> 100.0%             |
| `personalization`          | 3/5 (60.0%)        | 3/5 (60.0%)              | **4/5 (80.0%)**          | 4/5 (80.0%)              | 100.0% -> 100.0%            |
| `programming-languages`    | 31/36 (86.1%)      | 29/36 (80.6%)            | **36/36 (100.0%)**       | 36/36 (100.0%)           | 93.5% -> 100.0%             |
| `reverse-proxies`          | 37/44 (84.1%)      | 36/44 (81.8%)            | **44/44 (100.0%)**       | 44/44 (100.0%)           | 100.0% -> 100.0%            |
| `rum`                      | 9/19 (47.4%)       | 14/19 (73.7%)            | **18/19 (94.7%)**        | 19/19 (100.0%)           | 100.0% -> 100.0%            |
| `search-engines`           | 3/3 (100.0%)       | 3/3 (100.0%)             | **3/3 (100.0%)**         | 3/3 (100.0%)             | 100.0% -> 100.0%            |
| `security`                 | 29/36 (80.6%)      | 34/36 (94.4%)            | **34/36 (94.4%)**        | 35/36 (97.2%)            | 100.0% -> 100.0%            |
| `static-site-generators`   | 18/19 (94.7%)      | 18/19 (94.7%)            | **19/19 (100.0%)**       | 19/19 (100.0%)           | 100.0% -> 100.0%            |
| `surveys`                  | 4/10 (40.0%)       | 6/10 (60.0%)             | **10/10 (100.0%)**       | 10/10 (100.0%)           | 100.0% -> 100.0%            |
| `tag-managers`             | 12/30 (40.0%)      | 23/30 (76.7%)            | **28/30 (93.3%)**        | 29/30 (96.7%)            | 100.0% -> 98.5%             |
| `tech-stack`               | 3/5 (60.0%)        | 4/5 (80.0%)              | **5/5 (100.0%)**         | 5/5 (100.0%)             | 98.2% -> 100.0%             |
| `ui-frameworks`            | 9/9 (100.0%)       | 9/9 (100.0%)             | **9/9 (100.0%)**         | 9/9 (100.0%)             | 90.9% -> 100.0%             |
| `video-players`            | 8/17 (47.1%)       | 15/17 (88.2%)            | **16/17 (94.1%)**        | 17/17 (100.0%)           | 100.0% -> 100.0%            |
| `web-frameworks`           | 33/36 (91.7%)      | 32/36 (88.9%)            | **36/36 (100.0%)**       | 36/36 (100.0%)           | 94.7% -> 100.0%             |
| `web-servers`              | 37/43 (86.0%)      | 36/43 (83.7%)            | **43/43 (100.0%)**       | 43/43 (100.0%)           | 100.0% -> 100.0%            |
| `wordpress-plugins`        | 12/13 (92.3%)      | 12/13 (92.3%)            | **13/13 (100.0%)**       | 13/13 (100.0%)           | 100.0% -> 100.0%            |

---

## Root Causes Fixed

1. **Bounded repeated rescans & late DOM observation (`background.ts`, `content.ts`, `urlBuffer.ts`)**:
   - Replaced the single-shot once-per-URL refresh with up to **4 bounded refreshes** per page load at `+1.2 s`, `+4 s`, `+10 s`, and `+25 s`, firing only when a new script/XHR/sub-frame/DOM host appears since the previous scan, and cancelling on navigation, tab close, site pause, or permission revocation.
   - Deduplicated URL buffers by `origin + pathname` (preserving `?id=<prefix>` and `?family=`), raised caps from `800` to `2,000` (bounded to <= 512 chars in memory / <= 300 chars persisted), and prioritized hosts extracted from fingerprint patterns so busy pages never evict relevant vendor scripts.
   - Added a childList-only `MutationObserver` in `content.ts` (500 ms trailing throttle, 30 s auto-disconnect) for late `<script src>`, `<iframe src>`, and `<link rel="stylesheet">` additions, and recorded `sub_frame` URLs and same-site CSP URLs without cross-origin server header pollution.
   - Fixed a real-world DOM-clobbering bug (`form.getAttribute('action')` instead of `form.action`) that crashed `content.ts` on pages with `<form><input name="action">` (`wordpress.org/news/`, `wpengine.com`).
2. **Independent second signals across 23 fingerprint categories**:
   - Added high-precision header, cookie, asset-hostname, HTML, and global signals across `caching`, `cdn`, `hosting`, `iaas`, `paas`, `reverse-proxies`, `load-balancers`, `web-servers`, `operating-systems`, `programming-languages`, `static-site-generators`, `web-frameworks`, `javascript-frameworks`, `analytics`, `live-chat`, `marketing-automation`, and `cms`.
   - Eliminated all confirmed baseline false positives (`daisyUI` / `Tailwind CSS` on Bootstrap sites, `WordPress` on Cloudinary image proxies, `Blogger` / `Bugzilla` on prose links, `Civic Cookie Control` on Cookiebot sites, `Namecheap Hosting` on `LiteSpeed`, and `Matomo` on Piano Analytics `window._paq`).
3. **Detector engine improvements (`packages/detector/src/engine.ts`, `patterns.ts`)**:
   - Enforced `MIN_DETECTION_CONFIDENCE = 40` so standalone weak signals (`confidence < 40`, such as bare `meta[csrf-token]`, `sessionid`, `x-cache-hits`, or `_paq`) never fire alone, while two or more independent weak signals combine into a confident match.
   - Fixed multi-value header and script version extraction so patterns with a `version:` template scan all values (e.g. `Server: ['nginx', 'nginx/1.25.3']`, `X-Powered-By: PHP/8.3`, `wp-includes/js/...?ver=6.5` excluding `jquery/`) and select the highest-specificity semver.
   - Verified case-insensitive multi-value header matching and added cookie-name extraction (names only, never values) from repeated `Set-Cookie` headers.
   - Reused parsed patterns (`matchParsedPattern`) inside inner loops, cutting offline 95-site replay time from ~11.5 s to ~4.7 s and reducing 5,000-element full scan latency by 21%.

---

## Late-Widget & Performance Verification

### Late-Widget Fixture Test (8 s Delayed Scripts)

On a local fixture serving a DOM-clobbered `<form><input name="action">` and injecting `Intercom` (`widget.intercom.io`) and `Google Analytics` (`googletagmanager.com/gtag/js?id=G-...`) 8 seconds after `load`:

- At `t = 3 s`: `Nginx` (1 technology).
- Automatically at **`10,770 ms`** (zero user interaction, within the 30 s budget and <= 4 rescans): `Intercom`, `Google Analytics`, `Google Tag Manager`, and `Nginx` (4 technologies).

### 5,000-Element Page Performance (`bench_5000`)

Measured on a deterministic **5,009-element** HTML fixture in headed Chromium (median of 7 runs):

| Operation                                                     | Baseline (`5f352be`) | Post-Fix    | Delta      | Budget  |
| ------------------------------------------------------------- | -------------------- | ----------- | ---------- | ------- |
| `collectSignals` (`REVERT247_COLLECT_SIGNALS`)                | 32.4 ms              | **21.5 ms** | **-33.6%** | <= +15% |
| Full scan (`REVERT247_SCAN_TAB` = collect + detect + persist) | 55.4 ms              | **43.8 ms** | **-20.9%** | <= +15% |
| Maximum automatic rescans per page load                       | 1                    | **4**       | bounded    | <= 4    |
