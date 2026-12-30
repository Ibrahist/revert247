<div align="center">

<img src="apps/extension/assets/icons/logo.svg" alt="Revert247 Logo" width="96" height="96" />

# Revert247

**Revert247 is a free, open-source (MIT) web technology profiler built for developers, designers, security researchers, and curious builders. Pin Revert247 to your toolbar and browse normally: it automatically scans standard HTTP/HTTPS websites, updates its live badge count as pages load, and breaks down the full technology stack.**  
Built with Nuxt 3, Vue 3, TypeScript, Pinia, Tailwind CSS, and Manifest V3 — runs locally in your browser across **Chrome**, **Brave**, **Edge**, and **Firefox**.

🌐 **[https://revert247.netlify.app](https://revert247.netlify.app)**

[![CI](https://github.com/Ibrahist/Revert247/actions/workflows/ci.yml/badge.svg)](https://github.com/Ibrahist/Revert247/actions/workflows/ci.yml)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Available-16A34A?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox%20Add--ons-Available-FF7139?logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/revert247/)
[![Edge Add-ons](https://img.shields.io/badge/Edge%20Add--ons-Available-0078D4?logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno)
[![Release](https://img.shields.io/github/v/release/Ibrahist/Revert247?label=Release&color=2563EB)](https://github.com/Ibrahist/Revert247/releases)
[![Categories](<https://img.shields.io/badge/Categories-58%20(975%20Signatures)-2563EB.svg>)](#detection-categories)
[![React Icons](https://img.shields.io/badge/Icons-487%20Self--Hosted%20React%20Icons-0A0A0A.svg)](#-features)
[![Browsers](https://img.shields.io/badge/Browsers-Chrome%20%7C%20Brave%20%7C%20Edge%20%7C%20Firefox-0A0A0A.svg)](#install-in-all-browsers)
[![License: MIT](https://img.shields.io/badge/License-MIT-FACC15.svg)](LICENSE)

[Screenshots](#-screenshots) •
[Features](#-features) •
[Categories](#detection-categories) •
[Roadmap](#-roadmap) •
[Install in All Browsers](#-install-in-all-browsers) •
[Architecture](#-architecture--build-pipeline-choice) •
[Permissions](#-permissions-rationale) •
[Commands](#-development--verification-commands) •
[FAQ](#-faq)

</div>

### Get Revert247

<table align="center">
  <tr>
    <td align="center"><a href="https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl"><img src="docs/assets/browsers/chrome.svg" width="48" alt="Chrome" /><br /><b>Chrome</b></a><br /><sub>Chrome Web Store</sub></td>
    <td align="center"><a href="https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl"><img src="docs/assets/browsers/brave.svg" width="48" alt="Brave" /><br /><b>Brave</b></a><br /><sub>via Chrome Web Store</sub></td>
    <td align="center"><a href="https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno"><img src="docs/assets/browsers/edge.svg" width="48" alt="Microsoft Edge" /><br /><b>Edge</b></a><br /><sub>Edge Add-ons</sub></td>
    <td align="center"><a href="https://addons.mozilla.org/en-US/firefox/addon/revert247/"><img src="docs/assets/browsers/firefox.svg" width="48" alt="Firefox" /><br /><b>Firefox</b></a><br /><sub>Firefox Add-ons</sub></td>
  </tr>
</table>

<p align="center"><sub>Free, open source, 100% local. Also available as zip packages on <a href="https://github.com/Ibrahist/Revert247/releases">GitHub Releases</a>.</sub></p>

---

## 📸 Screenshots

### 🎬 Demo

<p align="center">
  <a href="docs/demo/demo.mp4">
    <img src="docs/demo/demo.gif" alt="Revert247 demo: scanning a site, searching results, toggling a site off and changing settings" width="720" />
  </a>
</p>

<p align="center"><sub>Click the preview to watch the full video (MP4, ~36 s).</sub></p>

### Extension Popup — Light & Dark Themes

Revert247 opens directly into a compact `760px` two-column masonry scanner with **Tech Stack** first followed alphabetically (**A–Z**), colored self-hosted **React Icons** on every category and item, live search, **JSON / CSV / Markdown / Copy** exports, **Dark / Light** theme toggle, and a per-site **On/Off** control.

<table>
  <tr>
    <th align="center">Light Theme</th>
    <th align="center">Dark Theme</th>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/popup-light.png" alt="Revert247 Extension Popup in Light Mode" width="100%" />
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/popup-dark.png" alt="Revert247 Extension Popup in Dark Mode" width="100%" />
    </td>
  </tr>
</table>

<p align="center"><sub>Top view of the popup — the popup scrolls to show every detected category.</sub></p>

### Per-Site On/Off Toggle & 58-Category Settings

Pause scanning for any website in one click (**Off for this site**), or customize enabled categories, ignored websites, theme, and custom JSON fingerprints in **Revert247 Settings**.

<table>
  <tr>
    <th align="center">Per-Site Toggle (Paused State)</th>
    <th align="center">Options &amp; 58 Categories</th>
  </tr>
  <tr>
    <td align="center" width="42%">
      <img src="docs/screenshots/popup-site-off.png" alt="Revert247 Per-Site Off Toggle State" width="100%" />
    </td>
    <td align="center" width="58%">
      <img src="docs/screenshots/options-page.png" alt="Revert247 Settings Page with 58 Detection Categories" width="100%" />
    </td>
  </tr>
</table>

---

## ✨ Features

| Capability                                            | Details                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| :---------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **58 Detection Categories (975 Built-in Signatures)** | Full-stack profiling across Web Frameworks, Web Servers, Livestreaming, Segmentation, Widgets, Photo Galleries, SEO, WordPress Themes, Message Boards, Search Engines, Caching, Authentication, Video Players, Payment Processors, RUM, Customer Data Platforms, Personalization, A/B Testing, Mobile Frameworks, Digital Asset Management, Surveys, Load Balancers, Form Builders, Geolocation, Maps, IaaS, Development, and more.                                                                                                                                                                                         |
| **Automatic Scanning & Pinned Badge Count**           | Automatically scans HTTP/HTTPS pages on navigation and tab switch (`tabs.onUpdated`, `tabs.onActivated`, startup), refreshes automatically when async/GTM scripts finish loading, and displays the live technology count on the pinned toolbar icon without clicking.                                                                                                                                                                                                                                                                                                                                                       |
| **Dedicated Extension Popup**                         | Opens straight into a clean `760px` two-column masonry layout ordered with **Tech Stack** first, then all remaining detected categories sorted alphabetically (**A–Z**) with percentage-free cards.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **487 Self-Hosted React Icons & 100% Logo Coverage**  | Bundled inline SVG icons from `react-icons` (`487` icons), `73` custom geometric brand emblems (Adobe, Oracle, IBM, Azure, etc.), and `348` contrast-checked monogram badges across all `975` signatures and `58` category headers — zero external icon requests.                                                                                                                                                                                                                                                                                                                                                           |
| **Dark / Light Mode & Per-Site On/Off Switch**        | Instant **Light / Dark** theme toggle in the popup and options page, plus a one-click **On/Off for this site** toggle that adds/removes the active hostname from your ignore list and immediately re-scans.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **High-Accuracy Multi-Signal Engine**                 | Inspects HTTP response & same-origin XHR headers, wildcard/dotted cookie & header prefixes, `<meta>` tags, Performance Resource Timing URLs, responsive `srcset`/`data-src`/`@font-face`/`iframe` assets, head+tail HTML, `:root` CSS variables, DOM, and wildcard main-world JS globals (`webpackChunk*`, `__sveltekit_*`, React/Vue/Next RSC).                                                                                                                                                                                                                                                                            |
| **Font Provenance & CIELAB Color Palette**            | Identifies active font families, weights, and source (`Google Fonts`, `Adobe Fonts`, self-hosted, system) alongside CIELAB-clustered primary colors with click-to-copy `HEX` / `RGB` / `HSL` swatches.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **One-Click Exports & Privacy-First MV3**             | Export scan results as **JSON**, **CSV**, **Markdown**, or a shareable clipboard summary. Available now on the [Chrome Web Store](https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl) (Chrome & Brave), [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno), and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/revert247/) (plus GitHub Releases for offline/developer installs), with an in-extension **Privacy** page (`/privacy`), zero telemetry, zero remote fonts/scripts, and strict MV3 CSP. |

<a id="detection-categories"></a>

<details>
<summary><strong>Detection Categories (58 Categories · 975 Built-in Signatures)</strong> — click to expand</summary>

Displayed in the popup with **Tech Stack** first, followed alphabetically (**A–Z**):

|  #  | Category                     | What It Detects / Examples                                                                                                    |
| :-: | :--------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
|  1  | **Tech Stack**               | High-level summary of the core frameworks, UI, hosting, CDN, and runtime stack                                                |
|  2  | **A/B Testing**              | Optimizely, VWO, AB Tasty, Kameleoon, Convert, Crazy Egg, Statsig, GrowthBook, SiteSpect, Maxymiser, etc.                     |
|  3  | **Advertising**              | Google Ads, Meta Pixel, TikTok Pixel, AdSense, LinkedIn Insight, Taboola, etc.                                                |
|  4  | **Analytics**                | Google Analytics (GA4), Plausible, Matomo, Hotjar, Mixpanel, PostHog, Amplitude, etc.                                         |
|  5  | **Authentication**           | Auth0, Clerk, Okta, Amazon Cognito, Microsoft Entra ID, Keycloak, Supabase Auth, NextAuth.js, Stytch, etc.                    |
|  6  | **Blogs**                    | WordPress, Ghost, Medium, Substack, Hugo, Jekyll, Hexo, Blogger, etc.                                                         |
|  7  | **Caching**                  | Cloudflare Cache, Varnish, Vercel Cache, WP Rocket, WP Super Cache, LiteSpeed Cache, Redis, Memcached, etc.                   |
|  8  | **CDN**                      | Cloudflare, Fastly, Amazon CloudFront, jsDelivr, unpkg, Akamai, Vercel Edge, etc.                                             |
|  9  | **CMS**                      | WordPress, Shopify, Drupal, Wix, Webflow, Ghost, Strapi, Sanity, Contentful, etc.                                             |
| 10  | **Cookie Compliance**        | OneTrust, Cookiebot, CookieYes, Didomi, Complianz, Osano, Usercentrics, Termly, etc.                                          |
| 11  | **Customer Data Platform**   | Segment, RudderStack, mParticle, Tealium AudienceStream, Snowplow, Hightouch, Lytics, etc.                                    |
| 12  | **Databases**                | PostgreSQL, MySQL, MongoDB, Redis, Supabase, Firebase, PlanetScale, Neon, etc.                                                |
| 13  | **Development**              | Storybook, Swagger UI, Redoc, Scalar, Vite, Parcel, Turbopack, Webpack, Apollo Client, Monaco Editor, etc.                    |
| 14  | **Digital Asset Management** | Cloudinary, Imgix, Bynder, Brandfolder, AEM Assets, Acquia DAM, Canto, Frontify, Uploadcare, ImageKit, etc.                   |
| 15  | **Ecommerce**                | Shopify, WooCommerce, Magento, BigCommerce, Spree Commerce, Squarespace Commerce, etc.                                        |
| 16  | **Feature Management**       | LaunchDarkly, Split.io, Flagsmith, Statsig, GrowthBook, PostHog Feature Flags, Optimizely, Unleash, etc.                      |
| 17  | **Font Scripts**             | Google Fonts, Adobe Fonts, Font Awesome, Bootstrap Icons, Bunny Fonts, etc.                                                   |
| 18  | **Form Builders**            | Typeform, Jotform, Tally, Google Forms, Formstack, Wufoo, Fillout, Formspree, WPForms, Gravity Forms, etc.                    |
| 19  | **Geolocation**              | MaxMind, IPinfo, ipapi, ipstack, IPGeolocation, Geoapify, GeoTargetly, Radar, Loqate, Smarty, DB-IP, etc.                     |
| 20  | **Hosting**                  | AWS S3/EC2, Azure App Service, Firebase Hosting, Cloudflare Workers, Hostinger, SiteGround, etc.                              |
| 21  | **IaaS**                     | Amazon Web Services, Microsoft Azure, Google Cloud Platform, DigitalOcean, Oracle Cloud, Vultr, Scaleway, etc.                |
| 22  | **Issue Trackers**           | Sentry, Bugsnag, Rollbar, Jira, Linear, Raygun, Airbrake, TrackJS, LogRocket, GitHub Issues, etc.                             |
| 23  | **JavaScript Frameworks**    | React, Vue.js, Nuxt, Next.js, Angular, Svelte, Astro, Remix, SolidJS, Qwik, etc.                                              |
| 24  | **JavaScript Libraries**     | jQuery, Lodash, GSAP, Three.js, Axios, Chart.js, D3.js, Hotwire Turbo, Stimulus, etc.                                         |
| 25  | **Live Chat**                | LiveChat, Tawk.to, Crisp, Intercom, Zendesk, Freshchat, Tidio, Olark, Drift, etc.                                             |
| 26  | **Livestreaming**            | Twitch Embed, YouTube Live, Vimeo Livestream, Restream, StreamYard, Mux Live, Agora, LiveKit, Daily.co, Amazon IVS, etc.      |
| 27  | **Load Balancers**           | AWS ELB/CLB, Cloudflare Load Balancing, Azure Application Gateway, HAProxy, Nginx, Envoy, F5 BIG-IP, etc.                     |
| 28  | **Maps**                     | Google Maps, Mapbox, Leaflet, OpenStreetMap, MapLibre GL JS, OpenLayers, HERE, TomTom, ArcGIS, CesiumJS, etc.                 |
| 29  | **Marketing Automation**     | HubSpot, Mailchimp, Klaviyo, Marketo, ActiveCampaign, Braze, Customer.io, etc.                                                |
| 30  | **Message Boards**           | Discourse, phpBB, vBulletin, XenForo, MyBB, SMF, Invision Community, Flarum, NodeBB, Vanilla Forums, bbPress, Lemmy, etc.     |
| 31  | **Miscellaneous**            | Spring Boot, ASP.NET Core, Blazor, Ruby on Rails, Laravel, Express, PWA, Emscripten, etc.                                     |
| 32  | **Mobile Frameworks**        | Ionic, Capacitor, Apache Cordova, Flutter Web, React Native Web, Expo, Framework7, Quasar, Onsen UI, etc.                     |
| 33  | **Operating Systems**        | Ubuntu, Debian, Alpine Linux, CentOS, Red Hat, Windows Server, FreeBSD, Amazon Linux, etc.                                    |
| 34  | **PaaS**                     | Vercel, Netlify, Cloudflare Pages, Heroku, Render, Railway, Fly.io, DigitalOcean App Platform, etc.                           |
| 35  | **Page Builders**            | Elementor, Divi, Webflow, Wix Studio, Gutenberg, WPBakery, Framer, Oxygen, etc.                                               |
| 36  | **Payment Processors**       | Stripe, PayPal, Adyen, Braintree, Paddle, Lemon Squeezy, Klarna, Square, Razorpay, Paystack, etc.                             |
| 37  | **Performance**              | Cloudflare Rocket Loader, LiteSpeed Cache, WP Rocket, Partytown, Quicklink, HTTP/3, etc.                                      |
| 38  | **Personalization**          | Dynamic Yield, Adobe Target, Monetate, Evergage, Nosto, Qubit, Algolia Recommend, Mutiny, Uniform, etc.                       |
| 39  | **Photo Galleries**          | Lightbox2, PhotoSwipe, Fancybox, lightGallery, GLightbox, Magnific Popup, Masonry, Envira Gallery, NextGEN Gallery, etc.      |
| 40  | **Primary Colors**           | CIELAB-clustered palette in `HEX` / `RGB` / `HSL` with role labels and one-click copy                                         |
| 41  | **Primary Fonts**            | Active font family, weights, and source (`Google Fonts`, `Adobe Fonts`, self-hosted, system)                                  |
| 42  | **Programming Languages**    | PHP, Python, Ruby, Java, C#/.NET, C++, Node.js, Go, Rust, Elixir, etc.                                                        |
| 43  | **Reverse Proxies**          | Nginx, HAProxy, Traefik, Varnish, Envoy, Kong, Squid, AWS ELB, etc.                                                           |
| 44  | **RUM**                      | Datadog RUM, New Relic Browser, Dynatrace RUM, Sentry Replay, SpeedCurve, Cloudflare Web Analytics, etc.                      |
| 45  | **Search Engines**           | Algolia, Algolia DocSearch, Elasticsearch, Meilisearch, Typesense, Coveo, Swiftype, Pagefind, Fuse.js, etc.                   |
| 46  | **Security**                 | Cloudflare Turnstile, reCAPTCHA, hCaptcha, HSTS, Content Security Policy, DataDome, Auth0, Clerk, etc.                        |
| 47  | **Segmentation**             | Segment, Braze, Iterable, CleverTap, MoEngage, Userpilot, Pendo, Blueshift, OneSignal, Appcues, Klaviyo, Customer.io, etc.    |
| 48  | **SEO**                      | Yoast SEO, Rank Math, All in One SEO, SEOPress, The SEO Framework, Ahrefs, Semrush, Schema App, Prerender.io, etc.            |
| 49  | **Static Site Generators**   | Hugo, Eleventy, Jekyll, Gatsby, Docusaurus, Astro, VitePress, MkDocs, Hexo, Pelican, Bridgetown, etc.                         |
| 50  | **Surveys**                  | Qualtrics, SurveyMonkey, Medallia, Delighted, Survicate, Sprig, Formbricks, Hotjar, Typeform, etc.                            |
| 51  | **Tag Managers**             | Google Tag Manager, Adobe Launch, Tealium iQ, Segment, Matomo Tag Manager, etc.                                               |
| 52  | **UI Frameworks**            | Tailwind CSS (v3 & v4), Bootstrap, Material UI, Bulma, Ant Design, Chakra UI, Radix UI, shadcn/ui, etc.                       |
| 53  | **Video Players**            | Video.js, Plyr, HLS.js, Dash.js, JW Player, Vimeo, YouTube Embed, Wistia, Mux Player, Brightcove, Loom, etc.                  |
| 54  | **Web Frameworks**           | Laravel, Django, Flask, FastAPI, Rails, Express, NestJS, Fastify, Hono, Phoenix, Spring Boot, ASP.NET, etc.                   |
| 55  | **Web Servers**              | Nginx, Apache, LiteSpeed, Caddy, IIS, Tomcat, Jetty, Gunicorn, Uvicorn, Puma, Cowboy, Tornado, Kestrel, etc.                  |
| 56  | **Widgets**                  | Elfsight, Common Ninja, POWr, SociableKIT, Juicer, Taggbox, Trustpilot Widget, Yotpo Reviews, Calendly, Weglot, Disqus, etc.  |
| 57  | **WordPress Plugins**        | Yoast SEO, WooCommerce, Elementor, Contact Form 7, Rank Math, WPForms, Gravity Forms, Jetpack, WPML, LearnDash, etc.          |
| 58  | **WordPress Themes**         | Astra, GeneratePress, OceanWP, Kadence, Divi Theme, Avada, Enfold, Hello Elementor, Neve, Storefront, Flatsome, Blocksy, etc. |

</details>

---

## 🗺️ Roadmap

These are planned ideas, not promises — every item must stay local-only with zero telemetry and zero remote assets, per [PRIVACY.md](PRIVACY.md). Have an idea? Open an [issue](https://github.com/Ibrahist/revert247/issues) or a [discussion](https://github.com/Ibrahist/revert247/discussions).

### Detection quality (highest priority)

- [ ] **Fingerprint test kit**: a `pnpm fp:test <url-or-file>` CLI printing matched signals, plus a popup button opening a signal-only GitHub issue.
- [ ] **False-positive regression corpus**: saved HTML and header snapshots of popular sites with expected results; CI fails when a fingerprint change shifts them.
- [ ] **"Why was this detected?" view**: show the matched signal (header, script URL, cookie name, global) per technology in the popup.
- [ ] **New categories**: grow the 58-category database further (e.g. CRMs, Help Desks, Booking, and Documentation).

### User features

- [ ] **Export and reports**: expand one-click JSON, CSV, or Markdown stack exports with richer shareable reports.
- [ ] **Bulk scan**: scan a list of URLs from the options page, only on hosts the user has allowed.
- [ ] **Change history per site**: store locally which technologies appeared or disappeared over time.
- [ ] **Compare two sites**: side-by-side stack diff.
- [ ] **Security hygiene hints**: flag missing HSTS, CSP, X-Content-Type-Options, and Referrer-Policy headers, plus bundled EOL versions.
- [ ] **Performance and weight hints**: third-party script count and size per category, from Resource Timing data.

### Accessibility and localization

- [ ] **Translations**: Swahili, Spanish, French, Arabic (with RTL), and Chinese on top of the existing `en.json`.
- [ ] **Accessibility pass**: keyboard navigation, focus order, and screen-reader labels in the popup and options page.

### Project health

- [ ] **Automated store releases**: automate publishing to the Chrome, Firefox, and Edge stores from tags, with checksums and an SBOM attached to each release.
- [ ] **Signed fingerprint updates (opt-in)**: update the database independently of the extension as a signed JSON bundle, off by default.
- [ ] **Public coverage dashboard**: categories, signature counts, and icon coverage generated at build time in the docs.

---

## 🌐 Install in All Browsers

Install Revert247 in one click from the **[Chrome Web Store](https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl)** (Chrome and Brave), **[Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno)**, or **[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/revert247/)**, or use a **GitHub Release `.zip` package**, or **build from source**.

### Option 0: Install from your browser's store (recommended)

| Browser                                                                             | Store                      | Link                                                                                                         | Notes                   |
| :---------------------------------------------------------------------------------- | :------------------------- | :----------------------------------------------------------------------------------------------------------- | :---------------------- |
| <img src="docs/assets/browsers/chrome.svg" width="20" alt="Chrome" /> **Chrome**    | **Chrome Web Store**       | [Add to Chrome](https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl)         | Click **Add to Chrome** |
| <img src="docs/assets/browsers/brave.svg" width="20" alt="Brave" /> **Brave**       | **Chrome Web Store**       | [Add to Brave](https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl)          | Click **Add to Brave**  |
| <img src="docs/assets/browsers/edge.svg" width="20" alt="Edge" /> **Edge**          | **Microsoft Edge Add-ons** | [Get for Edge](https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno) | Click **Get**           |
| <img src="docs/assets/browsers/firefox.svg" width="20" alt="Firefox" /> **Firefox** | **Firefox Add-ons (AMO)**  | [Add to Firefox](https://addons.mozilla.org/en-US/firefox/addon/revert247/)                                  | Requires Firefox 140+   |

**Updates:** Store installs update automatically; GitHub Release zips do not.

---

### Option A: Install from GitHub Releases (for testing, offline installs and development)

1. Go to the [Revert247 Releases](https://github.com/Ibrahist/Revert247/releases) page.
2. Download the latest archive for your browser:

   | Browser             | Release Archive                | Target Folder       |
   | :------------------ | :----------------------------- | :------------------ |
   | **Chrome / Brave**  | `revert247-chrome-v1.2.0.zip`  | `revert247-chrome`  |
   | **Microsoft Edge**  | `revert247-edge-v1.2.0.zip`    | `revert247-edge`    |
   | **Mozilla Firefox** | `revert247-firefox-v1.2.0.zip` | `revert247-firefox` |

3. Extract the downloaded `.zip` into a permanent folder on your computer (for example, `C:\Extensions\revert247-chrome\` or `~/extensions/revert247-chrome/`).
4. Load the extracted folder using the browser-specific steps below.

---

### Option B: Build from Source (for testing, offline installs and development)

Prerequisites: **Node.js >= 22** and **pnpm >= 10**.

```bash
git clone https://github.com/Ibrahist/Revert247.git
cd Revert247
pnpm install
pnpm build:all
```

This generates unpacked extension folders under `dist/`:

- `dist/chrome` (for Google Chrome & Brave)
- `dist/edge` (for Microsoft Edge)
- `dist/firefox` (for Mozilla Firefox)

---

### Browser-by-Browser Loading Guide

#### 1. Google Chrome

1. Open `chrome://extensions` in the address bar.
2. Toggle **Developer mode** ON (top-right corner).
3. Click **Load unpacked**.
4. Select the extracted `revert247-chrome` folder (or `dist/chrome` if built from source).
5. Pin **Revert247** from the Extensions toolbar puzzle icon, visit any website (`https://...`), and watch the badge count update automatically — click the icon anytime to inspect the full stack.

#### 2. Brave Browser

Brave uses the Chromium extension engine and runs the Chrome build natively.

1. Open `brave://extensions` in the address bar.
2. Toggle **Developer mode** ON (top-right corner).
3. Click **Load unpacked**.
4. Select the extracted `revert247-chrome` folder (or `dist/chrome`).
5. Pin **Revert247** in Brave's toolbar, open any webpage, and click the icon to inspect its detected categories, fonts, and colors.

#### 3. Microsoft Edge

1. Open `edge://extensions` in the address bar.
2. Toggle **Developer mode** ON (left sidebar or top toggle).
3. Click **Load unpacked**.
4. Select the extracted `revert247-edge` folder (or `dist/edge`).
5. Pin **Revert247** to the Edge toolbar — it scans automatically as you browse and displays the full breakdown on click.

#### 4. Mozilla Firefox

1. Open `about:debugging#/runtime/this-firefox` in the address bar.
2. Click **Load Temporary Add-on...**.
3. Open the extracted `revert247-firefox` folder (or `dist/firefox`) and select **`manifest.json`**.
4. Pin **Revert247** from Firefox's Extensions toolbar icon and open any HTTP/HTTPS website.

> [!NOTE]
> A signed, persistent build is now installed directly from [Firefox Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/revert247/). Temporary add-ons loaded through `about:debugging` are intended for developers and remain active until Firefox restarts (or use Firefox Developer Edition / Nightly with `xpinstall.signatures.required` disabled).

---

### Verify Installation

1. Visit any public HTTP/HTTPS site (for example, `https://nuxt.com`, `https://wordpress.org`, or `https://tailwindcss.com`).
2. Confirm the pinned **Revert247** toolbar icon automatically updates with the detected technology count badge without clicking.
3. Click the **Revert247** toolbar icon and confirm:
   - The popup opens directly to the detected categories view with **Tech Stack** first, followed alphabetically (**A–Z**), with colored **React Icons** on every category and item.
   - **Primary Fonts** and **Primary Colors** swatches populate (click any swatch to copy its `HEX` / `RGB` / `HSL` value).
   - Clicking the **Moon / Sun** button switches cleanly between **Light** and **Dark** themes.
   - Clicking **On for this site** toggles Revert247 off/on for the current hostname.

> [!IMPORTANT]
> **Internal pages note:** Browsers block extensions from injecting scripts into `chrome://`, `brave://`, `edge://`, `about:`, or extension store pages (`chromewebstore.google.com`, `microsoftedge.microsoft.com`, `addons.mozilla.org`). Test on normal `http://` or `https://` pages.

---

## 🏗️ Architecture & Build Pipeline Choice

To satisfy both **Nuxt 3 (`ssr: false`, `nuxt generate`)** for the extension UI and **Manifest V3** requirements across Chromium and Firefox in one command, Revert247 uses a **dual-stage Nuxt 3 + Vite build** (`apps/extension/scripts/build-extension.mjs`):

| Approach                                           | Pros                                                                                                                                                                                                                                      | Cons / Trade-offs                                                                                                      |  Decision  |
| :------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- | :--------: |
| **WXT**                                            | Great DX & HMR for extension scripts                                                                                                                                                                                                      | Adds another abstraction over Vite; Nuxt 3 static generation + strict inline-script stripping still needs custom hooks | Not chosen |
| **`vite-plugin-web-extension`**                    | Single Vite config for standard HTML pages                                                                                                                                                                                                | Assumes Vite owns HTML entrypoints directly, fighting `nuxt generate` + Nitro static output                            | Not chosen |
| **Nuxt 3 (`nuxt generate`) + Vite (`vite.build`)** | Full Nuxt 3 + Pinia + VueUse + Tailwind UI; deterministic IIFE bundles for MV3 `background`, `content`, and `injected`; automatic MV3 inline-script externalization and relative-path normalization; single `pnpm build:<target>` command | Slightly custom build script                                                                                           | **Chosen** |

---

## 🔐 Permissions Rationale

Revert247 requests only the permissions required for automatic local inspection (also documented in-extension at `/privacy` and in [PRIVACY.md](PRIVACY.md)):

| Permission                                        | Purpose                                                                                                                                                                           |
| :------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeTab`                                       | Provides active tab context when you interact with the popup or trigger a manual re-scan.                                                                                         |
| `scripting`                                       | Injects the lightweight content script (`22.0 KB`) and main-world probe (`4.1 KB`) to inspect DOM, CSS variables, loaded resources, fonts, colors, and JS globals locally.        |
| `storage`                                         | Stores UI theme, ignored hosts, enabled categories, and custom fingerprints (`browser.storage.local`) plus ephemeral per-tab scan buffers (`browser.storage.session`).            |
| `webRequest`                                      | Passively observes HTTP response headers and cookie names only (cookie values are discarded) locally to identify servers, CDNs, PaaS platforms, security headers, and runtimes.   |
| `host_permissions: ["http://*/*", "https://*/*"]` | Enables automatic background scanning and live pinned badge updates on standard HTTP/HTTPS web pages without requiring a click first. Internal browser schemes are never touched. |

---

## 📁 Monorepo Layout

```text
apps/extension/        # Nuxt 3 UI, 471 bundled React Icons + custom brand SVGs, MV3 background/content/injected scripts & builder
packages/detector/     # Standalone framework-agnostic TypeScript detection engine
packages/fingerprints/ # Versioned JSON fingerprint database & schema (58 categories · 975 technologies)
docs/                  # Design tokens, build docs, and extension feature screenshots
scripts/               # Local CI, privacy, bundle budget, and manifest verification scripts
```

---

## 🛠️ Development & Verification Commands

```bash
# Install dependencies
pnpm install

# Start Nuxt UI web preview (http://localhost:3000)
pnpm dev

# Build extension packages
pnpm build:chrome
pnpm build:firefox
pnpm build:edge
pnpm build:all

# Package zipped builds into dist/zips/
pnpm zip

# Quality & verification
pnpm validate:fingerprints
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm check:manifest
pnpm check:privacy
pnpm check:budget
pnpm ci:local
```

---

## ❓ FAQ

**Where can I install Revert247?**  
Revert247 is available in all three official browser stores: **[Chrome Web Store](https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl)** (for Chrome and Brave), **[Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/revert247/ggklkmppgkoaphdlmihncgbfddndkpno)**, and **[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/revert247/)**. Zip packages for testing and offline installs are also published on [GitHub Releases](https://github.com/Ibrahist/Revert247/releases).

**Does Revert247 send visited URLs anywhere?**  
No. All detection runs locally in your browser with zero external telemetry or remote assets (if you opt in to deep probes in Settings, Revert247 only requests `/robots.txt` and `/wp-json` from the visited site itself with `credentials: 'omit'`). See [PRIVACY.md](PRIVACY.md).

**Does the Chrome build work in Brave?**  
Yes. Brave is Chromium-based and installs directly from the **[Chrome Web Store](https://chromewebstore.google.com/detail/revert247/nmnkkblipkhjedfakemhifhomlhlmjcl)** (click **Add to Brave**), as well as loading the `dist/chrome` unpacked directory natively.

**Want to contribute or donate?**  
Visit **[github.com/Ibrahist](https://github.com/Ibrahist)** or open a pull request / issue in this repository! See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 📄 License

- Code: [MIT License](LICENSE)
- Bundled Fonts & Icons: SIL Open Font License 1.1 / MIT (see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md))
