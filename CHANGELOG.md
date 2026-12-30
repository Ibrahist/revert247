# Changelog

All notable changes to **Revert247** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Website and README now link to the Chrome Web Store listing (Chrome & Brave); Edge and Firefox shown as under review.

### Changed

- README: Revert247 is now available on the Chrome Web Store (Chrome & Brave), Firefox Add-ons and Microsoft Edge Add-ons; added browser icons.

## [1.2.0] - 2026-12-21

### Added

- **6 new detection categories (52 → 58 categories, 868 → 975 signatures):** added **Livestreaming** (`livestreaming`, 18 signatures), **Segmentation** (`segmentation`, 17 signatures, including `Segment` and `Braze` moved from `analytics`/`marketing-automation` without duplication), **Widgets** (`widgets`, 17 signatures), **Photo Galleries** (`photo-galleries`, 18 signatures), **SEO** (`seo`, 18 signatures, including `Yoast SEO`, `Rank Math`, and `All in One SEO` moved from `wordpress-plugins` with version/REST signals, plus 4 replacement WordPress plugins), and **WordPress Themes** (`wordpress-themes`, 20 themes with exact slug and `?ver=` extraction). Added 16 bundled `react-icons` (`487` total) and 79 WCAG-checked monograms (`348` total) for 100% brand logo coverage, registered all 6 categories in `POST_V1_CATEGORIES` for automatic enablement on upgrade, and added lossless build-time fingerprint compaction keeping `background.js` well under the 250 KB budget (`202.7 KB`).
- Accuracy & regression harness: added a 95-site real-world corpus (`scripts/accuracy/corpus.json`), Playwright live measurement runner (`scripts/accuracy/run.mjs`), 95 privacy-safe offline replay snapshots, CI snapshot regression suite (`packages/detector/tests/accuracy.snapshot.test.ts`), and before/after benchmark report (`docs/ACCURACY.md`).
- Detection recall & signal collection: added bounded repeated automatic rescans (up to 4 per page load at `+1.2 s`, `+4 s`, `+10 s`, `+25 s`, triggered only on new hosts), `origin + pathname` URL deduplication with fingerprint-host prioritization up to 2,000 URLs, a 30 s throttled childList `MutationObserver` for late DOM scripts/iframes/stylesheets, and `sub_frame` URL + same-site CSP signal capture.
- Fingerprints & detector engine: added independent second signals across 23 categories (pushing live infrastructure auto-scan recall from 88.5% to 99.6% across web servers, hosting, CDN, reverse proxies, caching, and load balancers), weak-signal combination with a `40` confidence floor, multi-value header/`Set-Cookie` matching, and improved multi-value version extraction with faster parsed-pattern reuse.
- UI: added a dedicated in-extension Privacy page (`/privacy`) linked from the navbar, footer, landing page, popup, and settings.
- README: added demo video and shortened popup screenshots.

### Fixed

- Detection reliability & precision: fixed a DOM-clobbering crash in `content.ts` on pages with `<form><input name="action">` and eliminated all confirmed corpus false positives (`daisyUI`/`Tailwind CSS` on Bootstrap sites, `WordPress` on third-party Cloudinary proxies, `Laravel`/`Django`/`Fastly Cache`/`Matomo` from standalone weak signals, `Civic Cookie Control` on Cookiebot, `Blogger`/`Bugzilla` on prose links, and `Namecheap Hosting` on `LiteSpeed`), bringing confirmed corpus false positives from 21 to 0.
- Landing page: replaced the cramped mobile permissions table with stacked cards, wrapped terminal code blocks on narrow viewports, aligned mobile hero CTAs and `>= 40px` touch targets, derived category/signature/icon counts dynamically from data, cleared navbar scroll-spy past Privacy, matched footer Explore links, made `[data-reveal]` visible by default, and improved search placeholder, scroll hints, and `:focus-visible` contrast.

## [1.1.0] - 2026-12-21

### Added

- README: added a Roadmap section listing planned features.
- **52nd detection category — Message Boards (`message-boards`):** added 19 forum and hosted-community signatures (`phpBB`, `vBulletin`, `XenForo`, `MyBB`, `Simple Machines Forum (SMF)`, `Invision Community`, `Flarum`, `NodeBB`, `Vanilla Forums`, `bbPress`, `Discuz!`, `FluxBB`, `Misago`, `Lemmy`, `Tapatalk`, `Circle`, `Mighty Networks`, `Khoros`, `Tribe`) and extended `Discourse` to both `message-boards` and `blogs` with header, cookie, DOM, and `Ruby on Rails` signals (total: 52 categories, 868 signatures). Added `SiPhpbb`, `SiVbulletin`, `SiNodebb`, `SiLemmy`, and `LuMessagesSquare` (`471` bundled React Icons) plus 15 WCAG-checked monogram badges (`269` total), and registered `message-boards` in `POST_V1_CATEGORIES` for automatic enablement on upgrade.
- **100% brand logo coverage across all 52 detection categories (868 signatures):** expanded bundled `react-icons` from 419 to 471 icons, added 73 original simplified geometric brand emblems (`customBrandIcons.ts`, including Adobe, Oracle, IBM, and Azure), and added 269 WCAG contrast-checked monogram badges (`brandMonograms.ts`).
- **Detection accuracy improvements:** added semver-specificity version ranking, guarded `excludes` resolution, fixed two-pass loaded webfont selection, expanded MAIN-world mount and version extraction (React, Vue, Angular, Preact), added CSS tail-rule and hydration-script sampling, derived all fingerprint headers for same-origin XHR merging, and eliminated signature false positives (`Cloudflare Pages`, `SiteGround`, `Amazon EC2`/`S3`, `Azure App Service`/`Front Door`, `Google Cloud CDN`, `Google Analytics`, `Plausible`, `Tealium AudienceStream`, `Nuxt Universal`, `Tailwind CSS`, `Flask`, `Matomo Tag Manager`).

### Fixed

- Headers referenced by user-defined custom fingerprints are now included in the persisted/XHR-merged header allowlist, so custom header rules keep matching after a service worker restart.
- Replies from the page's main world are now validated (requested paths only, primitive values, bounded strings), so a hostile page can no longer feed forged globals or a malformed payload into detection; the detector also tolerates a non-object `js` field.
- Settings are now written only by the background worker, so categories introduced by an update are no longer dropped when the popup or Options page saves a stale copy.
- Deep probes (`/robots.txt`, `/wp-json`) never follow redirects, keeping every probe on the visited origin.
- Markdown exports collapse whitespace in the page URL, title and font names; session tab results are cleared on navigation.
- `PRIVACY.md` permission table now matches the manifest; `docs/BUILDING.md` references `v1.0.0`.
- Custom fingerprint imports reject nested-quantifier (ReDoS-prone) regexes, over-long patterns, more than 200 entries and files over 512 KB.
- Copy buttons only show "copied" when the clipboard write succeeded; export downloads no longer revoke their blob URL immediately; the `/` search shortcut ignores textareas and modifier keys.

## [1.0.0] - 2026-12-19

### Added

- **51 detection categories & 849 built-in signatures:** Full-stack profiling across Tech Stack, A/B Testing, Advertising, Analytics, Authentication, Blogs, Caching, CDN, CMS, Cookie Compliance, Customer Data Platform, Databases, Development, Digital Asset Management, Ecommerce, Feature Management, Font Scripts, Form Builders, Geolocation, Hosting, IaaS, Issue Trackers, JavaScript Frameworks, JavaScript Libraries, Live Chat, Load Balancers, Maps, Marketing Automation, Miscellaneous (including Java, C#, C++, and Ruby ecosystems), Mobile Frameworks, Operating Systems, PaaS, Page Builders, Payment Processors, Performance, Personalization, Primary Colors, Primary Fonts, Programming Languages, Reverse Proxies, RUM, Search Engines, Security, Static Site Generators, Surveys, Tag Managers, UI Frameworks, Video Players, Web Frameworks, Web Servers, and WordPress Plugins.
- **Automatic background scanning, async refresh & pinned badge counts:** Enabled HTTP/HTTPS `host_permissions` (`http://*/*`, `https://*/*`) and automatic background scanning on `tabs.onUpdated`, `tabs.onActivated`, `runtime.onInstalled`, and `runtime.onStartup` across Chrome, Brave, Edge, and Firefox, with automatic stale-cache invalidation and debounced refresh when async/GTM scripts finish loading.
- **Clean extension-only popup controls:** Dedicated `760px` two-column masonry popup ordered with **Tech Stack** first followed alphabetically (A–Z), **Dark / Light** theme switcher, per-site **On/Off for this site** toggle, live search, JSON/CSV/Markdown/Copy exports, **419 self-hosted React Icons**, percentage-free cards, and bottom **"You want to contribute/donate?"** GitHub link.
- **High-accuracy detection engine & collectors across all 51 categories:**
  - Wildcard & dotted cookie/header prefix matching (`BIGipServer*`, `_pk_id.*`, `_hp2_id.*`, `_sp_id.*`, `ab.storage.*`, `_shopify_*`, `woocommerce_*`) and wildcard main-world JS global probes (`webpackChunk*`, `webpackJsonp*`, `__sveltekit_*`).
  - Production **React 18/19** (`__reactContainer$` / `__reactFiber$` / devtools hook), **Vue 3** (`__vue_app__` / `__VUE__`), and **Next.js App Router** (`__NEXT_RSC__`) mount detection in the main-world probe.
  - Responsive & lazy asset URL extraction (`img[srcset]`, `source[srcset]`, `img[data-src]`, `img[data-srcset]`, `video[poster]`, `iframe[data-src]`, `embed[src]`, `object[data]`, `link[rel="manifest"]`, and `@font-face` `src` URLs), Navigation Timing `nextHopProtocol` (HTTP/3), prioritized inline `<script>` & `<body>` sampling on large pages, and 55+ same-origin XHR/fetch tech header prefixes.
  - Hardened multi-signal rules and false-positive elimination across all 51 categories (`Eleventy`, `Meilisearch`, `NitroPack`, `MantisBT`, `Apache Struts`, `Shopware`, `Vercel Speed Insights`, `Brightcove`, `Wt`, `Commanders Act`, `Hotjar`, `Tailwind CSS` vs `Bootstrap 5`, `Fastly`, `Go`, `Elixir`, `Jitsu`, `Snowplow`, `Ping Identity`, `Quantcast Choice`, `Fontisto`, `PlanetScale`).

[Unreleased]: https://github.com/Ibrahist/Revert247/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/Ibrahist/Revert247/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Ibrahist/Revert247/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Ibrahist/Revert247/releases/tag/v1.0.0
