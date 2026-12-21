// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest'
import { detectTechnologies } from '../src/index.js'
import type { TechnologyFingerprint } from '@revert247/fingerprints'

describe('Detection engine', () => {
  it('detects WooCommerce + WordPress + PHP via HTML, meta, scripts, and transitive implies', () => {
    const result = detectTechnologies({
      url: 'https://shop.example.com/',
      title: 'Example Shop',
      meta: {
        generator: ['WordPress 6.7.2', 'WooCommerce 9.4.1'],
      },
      html: '<link rel="stylesheet" href="/wp-content/plugins/woocommerce/assets/css/style.css">',
      scripts: ['https://shop.example.com/wp-includes/js/jquery/jquery.min.js'],
      cookies: {
        wordpress_logged_in_abc: '1',
      },
    })

    const names = result.technologies.map((t) => t.name)
    expect(names).toContain('WooCommerce')
    expect(names).toContain('WordPress')
    expect(names).toContain('PHP')

    const wp = result.technologies.find((t) => t.name === 'WordPress')
    expect(wp?.version).toBe('6.7.2')
    expect(wp?.confidence).toBe(100)
    expect(result.grouped.cms.some((t) => t.name === 'WooCommerce')).toBe(true)
    expect(result.grouped['programming-languages'].some((t) => t.name === 'PHP')).toBe(true)
  })

  it('detects Next.js, React, Node.js, Tailwind CSS, and Vercel Edge Network', () => {
    const result = detectTechnologies({
      url: 'https://app.example.com',
      headers: {
        server: 'Vercel',
        'x-powered-by': 'Next.js 15.1.0',
      },
      html: '<div id="__next"></div><script id="__NEXT_DATA__" type="application/json">{}</script>',
      scripts: ['https://app.example.com/_next/static/chunks/main.js'],
      css: ['*,:after,:before{--tw-border-spacing-x:0;--tw-ring-offset-shadow:0 0 #0000}'],
      js: {
        'next.version': '15.1.0',
        'React.version': '19.0.0',
      },
    })

    const next = result.technologies.find((t) => t.name === 'Next.js')
    const react = result.technologies.find((t) => t.name === 'React')
    expect(next?.version).toBe('15.1.0')
    expect(react?.version).toBe('19.0.0')
    expect(result.technologies.some((t) => t.name === 'Node.js')).toBe(true)
    expect(result.technologies.some((t) => t.name === 'Tailwind CSS')).toBe(true)
    expect(result.technologies.some((t) => t.name === 'Vercel Edge Network')).toBe(true)
  })

  it('detects Nuxt, Vue.js, Google Analytics, and Cloudflare', () => {
    const result = detectTechnologies({
      url: 'https://nuxt.example.com',
      headers: {
        server: 'cloudflare',
        'cf-ray': '8f123abc-FRA',
      },
      meta: {
        generator: 'Nuxt 3.16.0',
      },
      scripts: [
        'https://nuxt.example.com/_nuxt/entry.js',
        'https://www.googletagmanager.com/gtag/js?id=G-12345',
      ],
      cookies: {
        _ga: 'GA1.1.123.456',
      },
      js: {
        '__NUXT__.config': true,
        'Vue.version': '3.5.13',
      },
    })

    expect(result.technologies.find((t) => t.name === 'Nuxt')?.version).toBe('3.16.0')
    expect(result.technologies.find((t) => t.name === 'Vue.js')?.version).toBe('3.5.13')
    expect(result.technologies.some((t) => t.name === 'Google Analytics')).toBe(true)
    expect(result.technologies.some((t) => t.name === 'Cloudflare')).toBe(true)
  })

  it('extracts DOM attribute versions for Angular and detects Nginx', () => {
    const result = detectTechnologies({
      url: 'https://ng.example.com',
      headers: { server: 'nginx/1.26.2' },
      dom: [
        {
          selector: '[ng-version]',
          exists: true,
          attributes: { 'ng-version': '19.1.2' },
        },
      ],
    })

    expect(result.technologies.find((t) => t.name === 'Angular')?.version).toBe('19.1.2')
    expect(result.technologies.find((t) => t.name === 'Nginx')?.version).toBe('1.26.2')
  })

  it('supports excludes, cycle-safe implies, custom fingerprints, and category filtering', () => {
    const custom: TechnologyFingerprint[] = [
      {
        name: 'CustomFrameworkA',
        categories: ['javascript-frameworks'],
        website: 'https://a.example.com',
        icon: 'a.svg',
        html: ['data-custom-a'],
        implies: ['CustomFrameworkB'],
        excludes: ['LegacyLib'],
      },
      {
        name: 'CustomFrameworkB',
        categories: ['javascript-libraries'],
        website: 'https://b.example.com',
        icon: 'b.svg',
        implies: ['CustomFrameworkA'],
      },
      {
        name: 'LegacyLib',
        categories: ['javascript-libraries'],
        website: 'https://legacy.example.com',
        icon: 'legacy.svg',
        html: ['data-legacy'],
      },
    ]

    const res = detectTechnologies(
      {
        url: 'https://custom.example.com',
        html: '<div data-custom-a data-legacy></div>',
      },
      {
        fingerprints: custom,
        enabledCategories: ['javascript-frameworks', 'javascript-libraries'],
      },
    )

    const names = res.technologies.map((t) => t.name)
    expect(names).toContain('CustomFrameworkA')
    expect(names).toContain('CustomFrameworkB')
    expect(names).not.toContain('LegacyLib')
  })

  it('does not detect Magento from a standalone PHPSESSID cookie', () => {
    const phpOnly = detectTechnologies({
      url: 'https://php-app.example.com',
      cookies: { PHPSESSID: 'abc123' },
    })
    const phpOnlyNames = phpOnly.technologies.map((t) => t.name)
    expect(phpOnlyNames).toContain('PHP')
    expect(phpOnlyNames).not.toContain('Magento')

    const magento = detectTechnologies({
      url: 'https://store.example.com',
      cookies: { 'mage-cache-sessid': 'xyz789' },
    })
    expect(magento.technologies.map((t) => t.name)).toContain('Magento')
  })

  it('computes graded confidence percentages from actual matched signals instead of 100% for every detection', () => {
    const htmlOnly = detectTechnologies({
      url: 'https://example.com',
      html: '<div id="__nuxt"></div>',
    })
    const nuxtHtml = htmlOnly.technologies.find((t) => t.name === 'Nuxt')
    const nodeImplied = htmlOnly.technologies.find((t) => t.name === 'Node.js')
    expect(nuxtHtml?.confidence).toBeLessThan(70)
    expect(nuxtHtml?.confidence).toBeGreaterThanOrEqual(45)
    expect(nodeImplied?.confidence).toBeLessThan(nuxtHtml!.confidence)

    const multiSignal = detectTechnologies({
      url: 'https://example.com',
      meta: { generator: 'Nuxt 3.16.0' },
      html: '<div id="__nuxt"></div>',
      scripts: ['https://example.com/_nuxt/entry.js'],
      js: { '__NUXT__.config': true },
    })
    const nuxtFull = multiSignal.technologies.find((t) => t.name === 'Nuxt')
    expect(nuxtFull?.confidence).toBeGreaterThan(nuxtHtml!.confidence)
    expect(nuxtFull?.confidence).toBe(100)

    const serverNoVer = detectTechnologies({
      url: 'https://example.com',
      headers: { server: 'nginx' },
    })
    const serverWithVer = detectTechnologies({
      url: 'https://example.com',
      headers: { server: 'nginx/1.26.2' },
    })
    const nginxNoVer = serverNoVer.technologies.find((t) => t.name === 'Nginx')
    const nginxWithVer = serverWithVer.technologies.find((t) => t.name === 'Nginx')
    expect(nginxNoVer?.confidence).toBeLessThan(100)
    expect(nginxWithVer?.confidence).toBeGreaterThan(nginxNoVer!.confidence)
    expect(nginxWithVer?.confidence).toBeLessThan(100)

    // Explicit \;confidence: tags remain respected verbatim
    const explicit = detectTechnologies({
      url: 'https://example.com',
      cookies: { csrftoken: 'abc' },
    })
    expect(explicit.technologies.find((t) => t.name === 'Django')?.confidence).toBe(50)
  })

  it('does not report shadcn/ui for ordinary --primary or --radius CSS variables', () => {
    const ordinary = detectTechnologies({
      url: 'https://plain.example.com',
      css: [':root{--primary:#c00;--radius:0.5rem;--secondary:#00c}'],
    })
    expect(ordinary.grouped['ui-frameworks']).toEqual([])
    expect(ordinary.grouped['javascript-frameworks']).toEqual([])

    const shadcn = detectTechnologies({
      url: 'https://shadcn.example.com',
      css: [
        ':root{--background:0 0% 100%;--card-foreground:222 47% 11%;--primary:222 47% 11%;--primary-foreground:210 40% 98%;--muted-foreground:215 16% 47%;--radius:0.5rem}',
      ],
    })
    expect(shadcn.technologies.map((t) => t.name)).toContain('shadcn/ui')
  })

  it('does not report daisyUI for generic data-theme CSS selectors', () => {
    const ordinary = detectTechnologies({
      url: 'https://themed.example.com',
      css: ["[data-theme='dark']{color:#fff;background:#111}"],
    })
    expect(ordinary.grouped['ui-frameworks']).toEqual([])
    expect(ordinary.technologies).toEqual([])

    const daisy = detectTechnologies({
      url: 'https://daisy.example.com',
      css: [':root{--fallback-p:#491eff}'],
    })
    expect(daisy.technologies.map((t) => t.name)).toContain('daisyUI')
  })

  it('does not report Fontisto for unrelated .fi- flag icon classes', () => {
    const flagIcons = detectTechnologies({
      url: 'https://flags.example.com',
      css: ['.fi{display:inline-block}.fi-us{background-image:url(/flags/us.svg)}'],
    })
    expect(flagIcons.technologies.map((t) => t.name)).not.toContain('Fontisto')

    const fontisto = detectTechnologies({
      url: 'https://icons.example.com',
      css: ["@font-face{font-family:'fontisto';src:url('/fonts/fontisto.woff2')}"],
    })
    expect(fontisto.technologies.map((t) => t.name)).toContain('Fontisto')
  })

  it('detects Java, C#, and C++ web frameworks and resolves their implied languages', () => {
    const javaRes = detectTechnologies({
      url: 'https://spring.example.com',
      headers: { 'x-application-context': 'application:prod' },
    })
    const javaNames = javaRes.technologies.map((t) => t.name)
    expect(javaNames).toContain('Spring Boot')
    expect(javaNames).toContain('Java')

    const csharpRes = detectTechnologies({
      url: 'https://blazor.example.com',
      headers: { server: 'Kestrel' },
      scripts: ['https://blazor.example.com/_framework/blazor.webassembly.js'],
      js: { Blazor: true },
    })
    const csharpNames = csharpRes.technologies.map((t) => t.name)
    expect(csharpNames).toContain('Blazor')
    expect(csharpNames).toContain('ASP.NET Core')
    expect(csharpNames).toContain('C#')
    expect(csharpNames).toContain('.NET')

    const cppRes = detectTechnologies({
      url: 'https://drogon.example.com',
      headers: { server: 'Drogon/1.9.8' },
    })
    const cppNames = cppRes.technologies.map((t) => t.name)
    expect(cppNames).toContain('Drogon')
    expect(cppNames).toContain('C++')
    expect(cppRes.technologies.find((t) => t.name === 'Drogon')?.version).toBe('1.9.8')

    const rubyRes = detectTechnologies({
      url: 'https://sinatra.example.com',
      headers: { server: 'Sinatra/4.1.1' },
      html: '<turbo-frame id="feed"></turbo-frame>',
    })
    const rubyNames = rubyRes.technologies.map((t) => t.name)
    expect(rubyNames).toContain('Sinatra')
    expect(rubyNames).toContain('Ruby')
    expect(rubyNames).toContain('Hotwire Turbo')
    expect(rubyRes.technologies.find((t) => t.name === 'Sinatra')?.version).toBe('4.1.1')
  })

  it('detects Payment Processors, RUM, Customer Data Platform, and Operating Systems categories', () => {
    const res = detectTechnologies({
      url: 'https://store.example.com/checkout',
      headers: {
        server: 'Apache/2.4.58 (Ubuntu)',
      },
      scripts: [
        'https://checkoutshopper-live.adyen.com/checkoutshopper/sdk/5.50.0/adyen.js',
        'https://js-cdn.dynatrace.com/jstag/1234/ruxitagentjs.js',
        'https://jssdkcdns.mparticle.com/js/v2/abc/mparticle.js',
      ],
      js: {
        AdyenCheckout: true,
        dtrum: true,
        mParticle: true,
      },
    })

    expect(res.grouped['payment-processors'].map((t) => t.name)).toContain('Adyen')
    expect(res.grouped.rum.map((t) => t.name)).toContain('Dynatrace RUM')
    expect(res.grouped['customer-data-platform'].map((t) => t.name)).toContain('mParticle')
    expect(res.grouped['operating-systems'].map((t) => t.name)).toContain('Ubuntu')

    const docsRes = detectTechnologies({
      url: 'https://docs.example.com/',
      meta: { generator: ['Docusaurus v3.5.2'] },
      scripts: ['https://sdk.launchdarkly.com/sdk/ldclient.min.js'],
      js: { LDClient: true },
    })
    expect(docsRes.grouped['feature-management'].map((t) => t.name)).toContain('LaunchDarkly')
    expect(docsRes.grouped['static-site-generators'].map((t) => t.name)).toContain('Docusaurus')
    expect(docsRes.technologies.find((t) => t.name === 'Docusaurus')?.version).toBe('3.5.2')

    // Issue Trackers category
    const trackerRes = detectTechnologies({
      url: 'https://issues.example.com/',
      headers: { 'x-arequestid': '123x456' },
      scripts: ['https://notify.bugsnag.com/'],
      js: { JIRA: true, Bugsnag: true },
    })
    const trackers = trackerRes.grouped['issue-trackers'].map((t) => t.name)
    expect(trackers).toContain('Jira')
    expect(trackers).toContain('Bugsnag')

    // Authentication & Video Players categories
    const authVideoRes = detectTechnologies({
      url: 'https://media.example.com/',
      scripts: [
        'https://global.oktacdn.com/okta-signin-widget/7.0.0/js/okta-sign-in.min.js',
        'https://player.vimeo.com/api/player.js',
      ],
      js: { OktaSignIn: true, 'Vimeo.Player': true },
    })
    expect(authVideoRes.grouped.authentication.map((t) => t.name)).toContain('Okta')
    expect(authVideoRes.grouped['video-players'].map((t) => t.name)).toContain('Vimeo Player')
  })

  it('matches prefixed headers, hostname URL patterns with paths, and resource requests accurately', () => {
    // Prefix headers (x-railway-, x-sg-, x-goog-) + trailing-$ URL patterns on paths
    const hostingRes = detectTechnologies({
      url: 'https://revert247.netlify.app/docs/getting-started',
      headers: {
        'x-railway-edge': 'railway/us-west1',
        'x-sg-cdn': '1',
      },
      requests: [
        'https://www.google-analytics.com/g/collect?v=2',
        'https://o123.ingest.us.sentry.io/api/1/envelope/',
        'https://api.segment.io/v1/p',
      ],
    })
    expect(hostingRes.grouped.paas.map((t) => t.name)).toContain('Netlify')
    expect(hostingRes.grouped.paas.map((t) => t.name)).toContain('Railway')
    expect(hostingRes.grouped.hosting.map((t) => t.name)).toContain('SiteGround')
    expect(hostingRes.grouped.analytics.map((t) => t.name)).toContain('Google Analytics')
    expect(hostingRes.grouped['issue-trackers'].map((t) => t.name)).toContain('Sentry')
    expect(hostingRes.grouped['customer-data-platform'].map((t) => t.name)).toContain('Segment')

    // Generic __tcfapi must not falsely trigger Quantcast Choice
    const tcfOnly = detectTechnologies({
      url: 'https://news.example.com/',
      js: { __tcfapi: true },
    })
    expect(tcfOnly.grouped['cookie-compliance'].map((t) => t.name)).not.toContain(
      'Quantcast Choice',
    )

    // Bootstrap 5 utility classes must not falsely trigger Tailwind CSS
    const bootstrapOnly = detectTechnologies({
      url: 'https://bs5.example.com/',
      css: [':root{--bs-primary:#0d6efd;--bs-body-bg:#fff}'],
      html: '<div class="d-flex px-3 py-2 bg-light text-dark" data-bs-toggle="modal"></div>',
    })
    const uiNames = bootstrapOnly.grouped['ui-frameworks'].map((t) => t.name)
    expect(uiNames).toContain('Bootstrap')
    expect(uiNames).not.toContain('Tailwind CSS')
  })

  it('detects production React/Vue roots, stylesheet assets, HTTP/3 protocol, and prevents false positives', () => {
    const res = detectTechnologies({
      url: 'https://modern-app.example.com/',
      meta: { 'x-navigation-protocol': ['h3'] },
      stylesheets: [
        'https://cdn.jsdelivr.net/npm/bulma@1.0.2/css/bulma.min.css',
        'https://modern-app.example.com/wp-content/plugins/elementor/assets/css/frontend.min.css',
        'https://modern-app.example.com/wp-content/plugins/wordpress-seo/css/dist/yoast.css',
      ],
      js: {
        __REACT_FIBER__: true,
        __VUE_MOUNT__: true,
      },
      headers: {
        'x-powered-by': 'Django',
        via: '1.1 varnish',
      },
      cookies: {
        pf_session: '',
        'sb-proj-auth-token': '',
      },
      scripts: ['https://modern-app.example.com/p.js'],
    })

    const names = res.technologies.map((t) => t.name)
    expect(names).toContain('React')
    expect(names).toContain('Vue.js')
    expect(names).toContain('HTTP/3')
    expect(names).toContain('jsDelivr')
    expect(names).toContain('Bulma')
    expect(names).toContain('Elementor')
    expect(names).toContain('Yoast SEO')
    expect(names).toContain('Supabase Auth')
    expect(names).toContain('Varnish')

    // Anti-false-positive guarantees
    expect(names).not.toContain('Ping Identity')
    expect(names).not.toContain('Go')
    expect(names).not.toContain('Fastly')
    expect(names).not.toContain('Jitsu')

    // Search Engines, Web Frameworks, Caching, and Web Servers categories
    const infraRes = detectTechnologies({
      url: 'https://api.example.com/',
      headers: {
        server: 'TornadoServer/6.4',
        'x-powered-by': 'NestJS',
        'cf-cache-status': 'HIT',
      },
      scripts: ['https://cdn.jsdelivr.net/npm/@docsearch/js@3/dist/umd/index.js'],
      js: { docsearch: true },
    })
    expect(infraRes.grouped['search-engines'].map((t) => t.name)).toContain('Algolia DocSearch')
    expect(infraRes.grouped['web-frameworks'].map((t) => t.name)).toContain('NestJS')
    expect(infraRes.grouped['web-servers'].map((t) => t.name)).toContain('Tornado')
    expect(infraRes.grouped.caching.map((t) => t.name)).toContain('Cloudflare Cache')

    // Newly added categories: development, personalization, ab-testing, mobile-frameworks,
    // digital-asset-management, surveys, load-balancers, form-builders, iaas
    const extendedRes = detectTechnologies({
      url: 'https://platform.example.com/',
      headers: {
        'x-amz-request-id': 'abc123',
        'x-iplb-request-id': 'lb-987',
      },
      scripts: [
        'https://cdn.dynamicyield.com/api/123/api_dynamic.js',
        'https://cdn-4.convertexperiments.com/js/123.js',
        'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        'https://siteintercept.qualtrics.com/dxjsmodule/CoreModule.js',
        'https://embed.typeform.com/next/embed.js',
        'https://platform.example.com/flutter_bootstrap.js',
        'https://platform.example.com/swagger-ui-bundle.js',
      ],
      js: {
        'DY.API': true,
        'convert.data': true,
        cloudinary: true,
        'QSI.API': true,
        _flutter: true,
        SwaggerUIBundle: true,
      },
    })
    expect(extendedRes.grouped.development.map((t) => t.name)).toContain('Swagger UI')
    expect(extendedRes.grouped.personalization.map((t) => t.name)).toContain('Dynamic Yield')
    expect(extendedRes.grouped['ab-testing'].map((t) => t.name)).toContain('Convert')
    expect(extendedRes.grouped['mobile-frameworks'].map((t) => t.name)).toContain('Flutter Web')
    expect(extendedRes.grouped['digital-asset-management'].map((t) => t.name)).toContain(
      'Cloudinary',
    )
    expect(extendedRes.grouped.surveys.map((t) => t.name)).toContain('Qualtrics')
    expect(extendedRes.grouped['load-balancers'].map((t) => t.name)).toContain(
      'OVHcloud Load Balancer',
    )
    expect(extendedRes.grouped['form-builders'].map((t) => t.name)).toContain('Typeform')
    expect(extendedRes.grouped.iaas.map((t) => t.name)).toContain('Amazon Web Services')

    // Geolocation & Maps categories
    const geoMapsRes = detectTechnologies({
      url: 'https://maps.example.com/',
      scripts: [
        'https://js.maxmind.com/js/apis/geoip2/v2.1/geoip2.js',
        'https://maps.googleapis.com/maps/api/js?key=DEMO',
        'https://api.mapbox.com/mapbox-gl-js/v3.7.0/mapbox-gl.js',
      ],
      js: {
        geoip2: true,
        'google.maps.Map': true,
        'mapboxgl.Map': true,
      },
    })
    expect(geoMapsRes.grouped.geolocation.map((t) => t.name)).toContain('MaxMind')
    expect(geoMapsRes.grouped.maps.map((t) => t.name)).toContain('Google Maps')
    expect(geoMapsRes.grouped.maps.map((t) => t.name)).toContain('Mapbox')
    expect(geoMapsRes.technologies.find((t) => t.name === 'Mapbox')?.version).toBe('3.7.0')
  })

  it('supports wildcard/dotted cookie prefix matching, Link header WordPress detection, and prevents prose false positives', () => {
    const detected = detectTechnologies({
      url: 'https://enterprise.example.com/',
      headers: {
        link: '<https://enterprise.example.com/wp-json/>; rel="https://api.w.org/"',
        'x-nextjs-cache': 'HIT',
      },
      cookies: {
        BIGipServerpool_web_prod: '',
        '_pk_id.1.abcd': '',
        '_hp2_id.98765': '',
        __stripe_mid: '',
        _fbp: '',
        _uetvid: '',
      },
      js: {
        'webpackChunk*': true,
        '__sveltekit_*': true,
      },
    })
    const names = detected.technologies.map((t) => t.name)
    expect(names).toContain('WordPress')
    expect(names).toContain('Next.js')
    expect(names).toContain('F5 BIG-IP')
    expect(names).toContain('Matomo')
    expect(names).toContain('Heap')
    expect(names).toContain('Stripe')
    expect(names).toContain('Meta Pixel')
    expect(names).toContain('Microsoft Advertising')
    expect(names).toContain('Webpack')
    expect(names).toContain('SvelteKit')

    // Prose mentioning tool names or generic session-/short globals must NOT trigger false positives
    const proseOnly = detectTechnologies({
      url: 'https://blog.example.com/article',
      html: '<article><p>Comparing eleventy, meilisearch, nitropack, mantisbt, and struts2 in modern stacks.</p></article>',
      cookies: { 'session-id': '' },
      js: { si: true, bc: true, Wt: true, tC: true, hj: true },
    })
    const proseNames = proseOnly.technologies.map((t) => t.name)
    expect(proseNames).not.toContain('Eleventy')
    expect(proseNames).not.toContain('Meilisearch')
    expect(proseNames).not.toContain('NitroPack')
    expect(proseNames).not.toContain('MantisBT')
    expect(proseNames).not.toContain('Apache Struts')
    expect(proseNames).not.toContain('Shopware')
    expect(proseNames).not.toContain('Vercel Speed Insights')
    expect(proseNames).not.toContain('Brightcove')
    expect(proseNames).not.toContain('Wt')
    expect(proseNames).not.toContain('Commanders Act')
    expect(proseNames).not.toContain('Hotjar')
  })

  it('eliminates false positives for Cloudflare Pages, SiteGround, EC2, Azure App Service, Plausible, Google Ads, Tailwind, and Tealium', () => {
    // Ordinary Cloudflare-proxied Nginx site must NOT trigger Cloudflare Pages or SiteGround
    const cfNginx = detectTechnologies({
      url: 'https://shop.example.com/',
      headers: {
        server: 'cloudflare',
        'cf-ray': '9a123456-IAD',
        'x-proxy-cache': 'HIT',
      },
    })
    const cfNames = cfNginx.technologies.map((t) => t.name)
    expect(cfNames).toContain('Cloudflare')
    expect(cfNames).not.toContain('Cloudflare Pages')
    expect(cfNames).not.toContain('SiteGround')

    // Real Cloudflare Pages deployment IS detected
    const cfPages = detectTechnologies({
      url: 'https://demo.pages.dev/',
      headers: { 'cf-ray': '9a123456-IAD' },
    })
    expect(cfPages.technologies.map((t) => t.name)).toContain('Cloudflare Pages')

    // Amazon S3 headers must imply AWS and NOT falsely report Amazon EC2
    const s3 = detectTechnologies({
      url: 'https://assets.example.com/',
      headers: {
        server: 'AmazonS3',
        'x-amz-request-id': 'REQ123',
        'x-amz-id-2': 'EXT456',
      },
    })
    const s3Names = s3.technologies.map((t) => t.name)
    expect(s3Names).toContain('Amazon S3')
    expect(s3Names).toContain('Amazon Web Services')
    expect(s3Names).not.toContain('Amazon EC2')

    // Azure Front Door header must imply Microsoft Azure and NOT falsely report Azure App Service
    const afd = detectTechnologies({
      url: 'https://portal.example.com/',
      headers: { 'x-azure-ref': '0abc123==' },
    })
    const afdNames = afd.technologies.map((t) => t.name)
    expect(afdNames).toContain('Azure Front Door')
    expect(afdNames).toContain('Microsoft Azure')
    expect(afdNames).not.toContain('Azure App Service')

    // Google Ads-only gtag script, generic /api/event, Google avatar images, generic --spacing, and plain Tealium iQ
    const clean = detectTechnologies({
      url: 'https://marketing.example.com/',
      scripts: [
        'https://www.googletagmanager.com/gtag/js?id=AW-987654321',
        'https://marketing.example.com/api/event',
        'https://lh3.googleusercontent.com/a/avatar123',
        'https://tags.tiqcdn.com/utag/demo/main/prod/utag.js',
      ],
      css: [':root{--spacing:8px;--brand:#1447c9}'],
      cookies: { utag_main: '' },
      js: { 'utag.link': true },
    })
    const cleanNames = clean.technologies.map((t) => t.name)
    expect(cleanNames).toContain('Tealium iQ')
    expect(cleanNames).not.toContain('Tealium AudienceStream')
    expect(cleanNames).not.toContain('Google Analytics')
    expect(cleanNames).not.toContain('Plausible')
    expect(cleanNames).not.toContain('Google Cloud CDN')
    expect(cleanNames).not.toContain('Tailwind CSS')
  })

  it('extracts framework versions from MAIN-world synthetic probes and prefers highest semver specificity', () => {
    const res = detectTechnologies({
      url: 'https://spa.example.com/',
      headers: { 'x-powered-by': 'Flask' },
      css: [':root{--tw-gradient-position:to right;--tw-shadow-color:#000}'],
      scripts: ['https://spa.example.com/_nuxt/entry.js'],
      js: {
        __REACT_FIBER__: '19.1.0',
        'React.version': '19',
        __VUE_MOUNT__: '3.5.13',
        __ANGULAR_NG__: '19.2.1',
      },
    })

    expect(res.technologies.find((t) => t.name === 'React')?.version).toBe('19.1.0')
    expect(res.technologies.find((t) => t.name === 'Vue.js')?.version).toBe('3.5.13')
    expect(res.technologies.find((t) => t.name === 'Angular')?.version).toBe('19.2.1')
    expect(res.technologies.find((t) => t.name === 'Flask')).toBeDefined()
    expect(res.technologies.find((t) => t.name === 'Tailwind CSS')).toBeDefined()
    // Client-only /_nuxt/ without SSR markers should detect Nuxt, not Nuxt Universal
    expect(res.technologies.map((t) => t.name)).toContain('Nuxt')
    expect(res.technologies.map((t) => t.name)).not.toContain('Nuxt Universal')
  })

  it('detects Message Boards (Discourse, phpBB, XenForo, Flarum, NodeBB, bbPress), resolves implies, and avoids generic prose false positives', () => {
    const discourse = detectTechnologies({
      url: 'https://community.example.com/',
      headers: { 'x-discourse-route': 'list/latest' },
      meta: { generator: ['Discourse 3.3.2'] },
      js: { 'Discourse.SiteSettings': true },
    })
    expect(discourse.grouped['message-boards'].map((t) => t.name)).toContain('Discourse')
    expect(discourse.technologies.find((t) => t.name === 'Discourse')?.version).toBe('3.3.2')
    expect(discourse.technologies.map((t) => t.name)).toEqual(
      expect.arrayContaining(['Ruby on Rails', 'Ruby']),
    )

    const phpbb = detectTechnologies({
      url: 'https://boards.example.com/',
      cookies: { phpbb3_9a8b_u: '' },
      dom: [{ selector: 'body#phpbb', exists: true }],
    })
    expect(phpbb.grouped['message-boards'].map((t) => t.name)).toContain('phpBB')
    expect(phpbb.technologies.map((t) => t.name)).toContain('PHP')

    const xenforo = detectTechnologies({
      url: 'https://xf.example.com/',
      cookies: { xf_csrf: '' },
      scripts: ['https://xf.example.com/js/xf/core-compiled.js'],
      js: { 'XF.config': true },
    })
    expect(xenforo.grouped['message-boards'].map((t) => t.name)).toContain('XenForo')
    expect(xenforo.technologies.map((t) => t.name)).toContain('PHP')

    const flarum = detectTechnologies({
      url: 'https://discuss.example.com/',
      cookies: { flarum_session: '' },
      dom: [{ selector: '#flarum-loading, #flarum-content', exists: true }],
      js: { 'flarum.core': true, 'app.forum': true },
    })
    expect(flarum.grouped['message-boards'].map((t) => t.name)).toContain('Flarum')
    expect(flarum.technologies.map((t) => t.name)).toContain('PHP')

    const nodebb = detectTechnologies({
      url: 'https://nodebb.example.com/',
      headers: { 'x-powered-by': 'NodeBB' },
      js: { 'ajaxify.data': true },
    })
    expect(nodebb.grouped['message-boards'].map((t) => t.name)).toContain('NodeBB')
    expect(nodebb.technologies.map((t) => t.name)).toContain('Node.js')

    const bbpress = detectTechnologies({
      url: 'https://wp.example.com/forums/',
      scripts: ['https://wp.example.com/wp-content/plugins/bbpress/templates/default/js/editor.js'],
      dom: [{ selector: '#bbpress-forums', exists: true }],
    })
    expect(bbpress.grouped['message-boards'].map((t) => t.name)).toContain('bbPress')
    expect(bbpress.grouped['wordpress-plugins'].map((t) => t.name)).toContain('bbPress')
    expect(bbpress.technologies.map((t) => t.name)).toEqual(
      expect.arrayContaining(['WordPress', 'PHP']),
    )

    // Plain blog page mentioning "forum" or board names in prose must NOT match any message board
    const plainBlog = detectTechnologies({
      url: 'https://blog.example.com/comparing-community-forums',
      title: 'How to pick a forum or message board',
      html: '<article><h1>Community forum comparison</h1><p>Many teams debate running a forum or discussion board like Discourse, phpBB, XenForo, vBulletin, Flarum, or NodeBB for user support.</p></article>',
    })
    expect(plainBlog.grouped['message-boards']).toEqual([])
  })

  it('detects infrastructure, servers, OS, frameworks, and self-hosted vendors via independent second signals', () => {
    const infra = detectTechnologies({
      url: 'https://edge.example.com/',
      headers: {
        server: ['gunicorn/22.0.0', 'Varnish'],
        via: ['1.1 Caddy', '1.1 wfe0.jinx.FreeBSD.org', '1.1 edge (Varnish/7.5)'],
        'server-timing': ['cfCacheStatus;desc="HIT"', 'cfEdge;dur=4,cfWorker;dur=12'],
        'x-timer': 'S1797845571.560476,VS0,VE2',
        'x-served': 'Nginx-Proxito-Sendfile',
        'x-amz-version-id': 'abc123',
        'akamai-cache-status': 'Hit from child',
        'x-lsadc-cache': 'hit',
        'x-dc': 'gcp-europe-west1',
      },
      cookies: {
        TiPMix: '',
        'connect.sid': '',
        _rails_session: '',
        ajs_anonymous_id: '',
        _vercel_jwt: '',
      },
    })
    const names = infra.technologies.map((t) => t.name)
    expect(names).toEqual(
      expect.arrayContaining([
        'Gunicorn',
        'Varnish',
        'Caddy',
        'Go',
        'FreeBSD',
        'Cloudflare Cache',
        'Cloudflare Workers',
        'Fastly',
        'Nginx',
        'Amazon S3',
        'Akamai Cache',
        'LiteSpeed Cache',
        'Google Cloud Platform',
        'Azure App Service',
        'Express',
        'Ruby on Rails',
        'Segment',
        'Vercel',
      ]),
    )
    expect(infra.technologies.find((t) => t.name === 'Varnish')?.version).toBe('7.5')
    expect(infra.technologies.find((t) => t.name === 'Gunicorn')?.version).toBe('22.0.0')

    // Tolerant Server matching with suffixes (Apache/2.4.58 (Ubuntu), istio-envoy, OpenLiteSpeed)
    const servers = detectTechnologies({
      url: 'https://srv.example.com/',
      headers: {
        server: ['Apache/2.4.58 (Ubuntu)', 'istio-envoy/1.31.0', 'OpenLiteSpeed/1.8.2'],
      },
    })
    expect(servers.technologies.find((t) => t.name === 'Apache HTTP Server')?.version).toBe(
      '2.4.58',
    )
    expect(servers.technologies.map((t) => t.name)).toContain('Ubuntu')
    expect(servers.technologies.find((t) => t.name === 'Envoy')?.version).toBe('1.31.0')
    expect(servers.technologies.find((t) => t.name === 'LiteSpeed')?.version).toBe('1.8.2')

    // Self-hosted / proxied vendors & Remix/MkDocs/Stripe/Zendesk
    const vendors = detectTechnologies({
      url: 'https://app.example.com/',
      headers: { 'x-stripe-proxy-response': 'upstream' },
      html: '<head><link data-remix-managed-head="true" /><script>_paq.push(["trackPageView"]); window.intercomSettings = {}; drift.load("abc");</script></head>',
      scripts: [
        'https://www.zndsk.com/hub.html',
        'https://app.example.com/assets/three.module.@abc.js',
      ],
      stylesheets: ['https://app.example.com/assets/_mkdocstrings.css'],
      js: { plausible: true },
    })
    const vNames = vendors.technologies.map((t) => t.name)
    expect(vNames).toEqual(
      expect.arrayContaining([
        'Stripe',
        'Remix',
        'Matomo',
        'Intercom',
        'Drift',
        'Zendesk',
        'Three.js',
        'MkDocs',
        'Plausible',
      ]),
    )
  })

  it('prevents false positives on generic markers, third-party proxies, prose links, and devtool globals', () => {
    const clean = detectTechnologies({
      url: 'https://clean.example.com/',
      headers: {
        'x-turbo-charged-by': 'LiteSpeed',
      },
      html: '<main class="tracking-tight"><a href="https://news.blogspot.com/post">Blog</a><a href="https://bugs.example.org/show_bug.cgi?id=1">Bug</a></main>',
      requests: [
        'https://res.cloudinary.com/demo/image/fetch/https://blog.example.com/wp-content/uploads/hero.png',
      ],
      dom: [{ selector: '[data-theme] .btn, .drawer-toggle', exists: true }],
      js: {
        CookieControl: true,
        __REDUX_DEVTOOLS_EXTENSION__: true,
      },
    })
    const names = clean.technologies.map((t) => t.name)
    expect(names).toContain('LiteSpeed')
    expect(names).not.toContain('WordPress')
    expect(names).not.toContain('WordPress Stack')
    expect(names).not.toContain('Namecheap Hosting')
    expect(names).not.toContain('Blogger')
    expect(names).not.toContain('Bugzilla')
    expect(names).not.toContain('daisyUI')
    expect(names).not.toContain('Tailwind CSS')
    expect(names).not.toContain('Civic Cookie Control')
  })

  it('suppresses standalone weak signals and combines two independent weak signals into a confident match', () => {
    const custom: TechnologyFingerprint[] = [
      {
        name: 'AcmeEdge',
        categories: ['cdn'],
        website: 'https://acme.example.com',
        icon: 'acme.svg',
        cookies: {
          acme_sid: '\\;confidence:30',
        },
        headers: {
          'x-acme-host': 'edge\\.acme\\.net\\;confidence:30',
        },
      },
    ]

    // Single weak cookie (30) alone must not fire
    const cookieOnly = detectTechnologies(
      { url: 'https://site.example.com/', cookies: { acme_sid: '' } },
      { fingerprints: custom },
    )
    expect(cookieOnly.technologies).toEqual([])

    // Single weak header (30) alone must not fire
    const headerOnly = detectTechnologies(
      { url: 'https://site.example.com/', headers: { 'x-acme-host': 'edge.acme.net' } },
      { fingerprints: custom },
    )
    expect(headerOnly.technologies).toEqual([])

    // Two independent weak signals (30 + 30) combine into a confident match
    const combined = detectTechnologies(
      {
        url: 'https://site.example.com/',
        cookies: { acme_sid: '' },
        headers: { 'X-Acme-Host': 'edge.acme.net' },
      },
      { fingerprints: custom },
    )
    const acme = combined.technologies.find((t) => t.name === 'AcmeEdge')
    expect(acme).toBeDefined()
    expect(acme?.confidence).toBeGreaterThanOrEqual(50)

    // Built-in weak signals alone must not fire on unrelated sites
    const loneWeakBuiltins = detectTechnologies({
      url: 'https://unrelated.example.com/',
      headers: { 'x-cache-hits': '42', 'x-cache': 'cp1087 hit' },
      meta: { 'csrf-token': 'abc123' },
      cookies: { sessionid: '' },
      js: { _paq: true },
    })
    const loneNames = loneWeakBuiltins.technologies.map((t) => t.name)
    expect(loneNames).not.toContain('Fastly Cache')
    expect(loneNames).not.toContain('Apache Traffic Server')
    expect(loneNames).not.toContain('Laravel')
    expect(loneNames).not.toContain('Django')
    expect(loneNames).not.toContain('Python')
    expect(loneNames).not.toContain('Matomo')

    // Paired weak built-in signals combine cleanly
    const pairedBuiltins = detectTechnologies({
      url: 'https://paired.example.com/',
      headers: {
        'x-fastly-request-id': 'req-123',
        'x-cache-hits': '5',
        'x-cache': 'cp1087 hit',
        'x-cache-status': 'hit-front',
        'server-timing': ['cdn-cache; desc=HIT'],
        'x-akamai-transformed': '9 1024 0 -',
      },
    })
    const pairedNames = pairedBuiltins.technologies.map((t) => t.name)
    expect(pairedNames).toContain('Fastly Cache')
    expect(pairedNames).toContain('Apache Traffic Server')
    expect(pairedNames).toContain('Akamai Cache')
  })

  it('extracts versions from Server, X-Powered-By, WordPress script URLs, meta generator, and repeated headers', () => {
    const res = detectTechnologies({
      url: 'https://blog.example.com/',
      headers: {
        Server: ['nginx', 'nginx/1.25.3'],
        'X-Powered-By': ['PHP/8.3.12'],
      },
      meta: {
        generator: ['Drupal 11.1.0'],
      },
      scripts: [
        'https://blog.example.com/wp-includes/js/jquery/jquery.min.js?ver=3.7.1',
        'https://blog.example.com/wp-includes/js/dist/hooks.min.js?ver=2810c76e705dd1a53b18',
        'https://blog.example.com/wp-includes/js/wp-embed.min.js?ver=6.5',
      ],
    })

    expect(res.technologies.find((t) => t.name === 'Nginx')?.version).toBe('1.25.3')
    expect(res.technologies.find((t) => t.name === 'PHP')?.version).toBe('8.3.12')
    expect(res.technologies.find((t) => t.name === 'Drupal')?.version).toBe('11.1.0')
    expect(res.technologies.find((t) => t.name === 'WordPress')?.version).toBe('6.5')

    // jQuery ?ver= alone must not be reported as the WordPress version
    const jqueryOnly = detectTechnologies({
      url: 'https://blog.example.com/',
      scripts: ['https://blog.example.com/wp-includes/js/jquery/jquery.min.js?ver=3.7.1'],
    })
    const wp = jqueryOnly.technologies.find((t) => t.name === 'WordPress')
    expect(wp).toBeDefined()
    expect(wp?.version).toBeUndefined()
  })

  it('matches repeated multi-value headers and Set-Cookie entries per value with case-insensitive header keys', () => {
    const res = detectTechnologies({
      url: 'https://edge.example.com/',
      headers: {
        'SET-COOKIE': [
          'session_nonce=123; Path=/; HttpOnly',
          'PHPSESSID=secretval; Path=/; Secure',
          '__cf_bm=tokenval; Path=/; HttpOnly',
        ],
        'X-CACHE': 'MISS',
        'x-cache': ['BYPASS', 'Hit from cloudfront'],
        VIA: ['1.1 edge-a', '1.1 varnish'],
      },
    })

    const names = res.technologies.map((t) => t.name)
    expect(names).toContain('PHP')
    expect(names).toContain('Cloudflare')
    expect(names).toContain('CloudFront Cache')
    expect(names).toContain('Varnish')
  })

  it('detects Livestreaming, Segmentation, Widgets, Photo Galleries, SEO, and WordPress Themes with versions, implies, single-instance moves, and negative guards', () => {
    // 1. SEO: Yoast SEO HTML comment with version + Rank Math + All in One SEO (moved from wordpress-plugins, detected exactly once each)
    const seoRes = detectTechnologies({
      url: 'https://blog.example.com/',
      html: '<!-- This site is optimized with the Yoast SEO plugin v22.1 - https://yoast.com/ -->',
      scripts: [
        'https://blog.example.com/wp-content/plugins/wordpress-seo/js/dist/frontend.js',
        'https://analytics.ahrefs.com/analytics.js',
      ],
      meta: {
        'google-site-verification': 'abc123token',
        'msvalidate.01': 'def456token',
      },
      headers: {
        'x-prerender-requestid': 'pr-999',
      },
    })
    const yoastEntries = seoRes.technologies.filter((t) => t.name === 'Yoast SEO')
    expect(yoastEntries).toHaveLength(1)
    expect(yoastEntries[0]?.version).toBe('22.1')
    expect(yoastEntries[0]?.categories).toEqual(
      expect.arrayContaining(['seo', 'wordpress-plugins']),
    )
    expect(seoRes.grouped.seo.map((t) => t.name)).toEqual(
      expect.arrayContaining([
        'Yoast SEO',
        'Ahrefs',
        'Google Search Console',
        'Bing Webmaster Tools',
        'Prerender.io',
      ]),
    )
    expect(seoRes.grouped['wordpress-plugins'].map((t) => t.name)).toContain('Yoast SEO')
    expect(seoRes.technologies.map((t) => t.name)).toContain('WordPress')

    // 2. WordPress Themes: Astra with ?ver=4.6.0 implies WordPress
    const themeRes = detectTechnologies({
      url: 'https://astra-site.example.com/',
      stylesheets: [
        'https://astra-site.example.com/wp-content/themes/astra/assets/css/minified/main.min.css?ver=4.6.0',
      ],
      dom: [{ selector: 'body.ast-desktop, body.theme-astra', exists: true }],
    })
    const astra = themeRes.technologies.find((t) => t.name === 'Astra')
    expect(astra).toBeDefined()
    expect(astra?.version).toBe('4.6.0')
    expect(themeRes.grouped['wordpress-themes'].map((t) => t.name)).toContain('Astra')
    expect(themeRes.technologies.map((t) => t.name)).toEqual(
      expect.arrayContaining(['WordPress', 'PHP']),
    )

    // 3. Photo Galleries: Fancybox + PhotoSwipe DOM & globals
    const galleryRes = detectTechnologies({
      url: 'https://photos.example.com/',
      scripts: [
        'https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.umd.js',
        'https://cdn.jsdelivr.net/npm/photoswipe@5.4/dist/photoswipe-lightbox.esm.min.js',
      ],
      dom: [
        { selector: '.fancybox-container, .fancybox__container, [data-fancybox]', exists: true },
        { selector: '.pswp', exists: true },
      ],
      js: { Fancybox: true, PhotoSwipe: true },
    })
    expect(galleryRes.grouped['photo-galleries'].map((t) => t.name)).toEqual(
      expect.arrayContaining(['Fancybox', 'PhotoSwipe']),
    )

    // 4. Livestreaming: Twitch Embed iframe URL + Agora SDK
    const liveRes = detectTechnologies({
      url: 'https://stream.example.com/',
      html: '<iframe src="https://player.twitch.tv/?channel=example&parent=stream.example.com"></iframe>',
      scripts: ['https://download.agora.io/sdk/release/AgoraRTC_N.js'],
      dom: [{ selector: 'iframe[src*="player.twitch.tv"]', exists: true }],
      js: { 'Twitch.Embed': true, AgoraRTC: true },
    })
    expect(liveRes.grouped.livestreaming.map((t) => t.name)).toEqual(
      expect.arrayContaining(['Twitch Embed', 'Agora']),
    )

    // 5. Widgets: Elfsight div + script, Trustpilot Widget
    const widgetRes = detectTechnologies({
      url: 'https://widgets.example.com/',
      html: '<div class="elfsight-app-12345"></div>',
      scripts: [
        'https://static.elfsight.com/platform/platform.js',
        'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js',
      ],
      dom: [{ selector: '[class*="elfsight-app-"]', exists: true }],
    })
    expect(widgetRes.grouped.widgets.map((t) => t.name)).toEqual(
      expect.arrayContaining(['Elfsight', 'Trustpilot Widget']),
    )

    // 6. Segmentation: Braze + Segment (moved from marketing-automation/analytics, detected once each) + Pendo
    const segRes = detectTechnologies({
      url: 'https://app.example.com/',
      scripts: [
        'https://js.appboycdn.com/web-sdk/5.0/braze.min.js',
        'https://cdn.segment.com/analytics.js/v1/abc/analytics.min.js',
        'https://cdn.pendo.io/agent/static/xyz/pendo.js',
      ],
      js: { 'braze.initialize': true, 'analytics.identify': true, 'pendo.initialize': true },
    })
    expect(segRes.technologies.filter((t) => t.name === 'Braze')).toHaveLength(1)
    expect(segRes.technologies.filter((t) => t.name === 'Segment')).toHaveLength(1)
    expect(segRes.grouped.segmentation.map((t) => t.name)).toEqual(
      expect.arrayContaining(['Braze', 'Segment', 'Pendo']),
    )
    expect(segRes.grouped.analytics.map((t) => t.name)).toContain('Segment')
    expect(segRes.grouped['marketing-automation'].map((t) => t.name)).toContain('Braze')

    // Negative guards for all 6 new categories: generic prose mentioning "live", "segment", "widget", "gallery", "seo", "theme" must NOT match
    const plainArticle = detectTechnologies({
      url: 'https://plain.example.com/guide',
      title: 'Live photo gallery widget and SEO theme segmentation guide',
      html: '<article><h1>Live stream gallery &amp; SEO tips</h1><p>Choose a responsive theme, optimize SEO, build a photo gallery widget, broadcast live video, and segment your audience.</p></article>',
    })
    expect(plainArticle.grouped.livestreaming).toEqual([])
    expect(plainArticle.grouped.segmentation).toEqual([])
    expect(plainArticle.grouped.widgets).toEqual([])
    expect(plainArticle.grouped['photo-galleries']).toEqual([])
    expect(plainArticle.grouped.seo).toEqual([])
    expect(plainArticle.grouped['wordpress-themes']).toEqual([])
  })
})
