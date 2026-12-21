// SPDX-License-Identifier: MIT
import { CATEGORY_FINGERPRINT_FILES, FINGERPRINT_CATEGORIES } from '@revert247/fingerprints'
import { describe, expect, it } from 'vitest'
import { BRAND_MONOGRAMS } from '../src/utils/brandMonograms.js'
import { CUSTOM_BRAND_ICONS } from '../src/utils/customBrandIcons.js'
import {
  getBrandIconDef,
  getCategoryIconClass,
  getCategoryReactIcon,
  getTechnologyReactIcon,
  hasDedicatedBrandLogo,
} from '../src/utils/icons.js'
import { REACT_ICONS } from '../src/utils/reactIconsData.js'

function contrastRatioAgainstWhite(hex: string): number {
  const channels = [1, 3, 5].map((i) => {
    const srgb = parseInt(hex.slice(i, i + 2), 16) / 255
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!
  return 1.05 / (luminance + 0.05)
}

describe('React Icons & Brand Logo mapping', () => {
  it('provides a valid react-icons definition for all 58 detection categories', () => {
    expect(FINGERPRINT_CATEGORIES.length).toBe(58)
    for (const cat of FINGERPRINT_CATEGORIES) {
      const iconName = getCategoryReactIcon(cat)
      const def = REACT_ICONS[iconName]
      expect(def, `Missing REACT_ICONS entry for ${iconName}`).toBeDefined()
      expect(def.children.length).toBeGreaterThan(0)
      expect(getCategoryIconClass(cat)).toMatch(/^bi-[a-z0-9-]+$/)
    }
  })

  it('maps programming languages, tech stacks, frameworks, Adobe, Amazon, and major brands to authentic SVGs', () => {
    expect(getTechnologyReactIcon('PHP', ['programming-languages']).icon).toBe('SiPhp')
    expect(getTechnologyReactIcon('Python', ['programming-languages']).icon).toBe('SiPython')
    expect(getTechnologyReactIcon('Ruby', ['programming-languages']).icon).toBe('SiRuby')
    expect(getTechnologyReactIcon('Ruby on Rails', ['miscellaneous']).icon).toBe('SiRubyonrails')
    expect(getTechnologyReactIcon('Sinatra', ['miscellaneous']).icon).toBe('SiRubysinatra')
    expect(getTechnologyReactIcon('Hotwire Turbo', ['miscellaneous']).icon).toBe('SiHotwire')
    expect(getTechnologyReactIcon('Stimulus', ['miscellaneous']).icon).toBe('SiStimulus')
    expect(getTechnologyReactIcon('Java', ['programming-languages']).icon).toBe('FaJava')
    expect(getTechnologyReactIcon('C#', ['programming-languages']).icon).toBe('SiSharp')
    expect(getTechnologyReactIcon('C++', ['programming-languages']).icon).toBe('SiCplusplus')
    expect(getTechnologyReactIcon('Spring Boot', ['miscellaneous']).icon).toBe('SiSpringboot')
    expect(getTechnologyReactIcon('Quarkus', ['miscellaneous']).icon).toBe('SiQuarkus')
    expect(getTechnologyReactIcon('Blazor', ['miscellaneous']).icon).toBe('SiBlazor')
    expect(getTechnologyReactIcon('Drogon', ['miscellaneous']).icon).toBe('SiCplusplus')
    expect(getTechnologyReactIcon('.NET', ['programming-languages']).icon).toBe('SiDotnet')
    expect(getTechnologyReactIcon('Node.js', ['programming-languages']).icon).toBe('SiNodedotjs')
    expect(getTechnologyReactIcon('Go', ['programming-languages']).icon).toBe('SiGo')
    expect(getTechnologyReactIcon('Rust', ['programming-languages']).icon).toBe('SiRust')
    expect(getTechnologyReactIcon('TypeScript', ['programming-languages']).icon).toBe(
      'SiTypescript',
    )
    expect(getTechnologyReactIcon('JAMstack', ['tech-stack']).icon).toBe('SiJamstack')
    expect(getTechnologyReactIcon('Next.js App Router', ['tech-stack']).icon).toBe('SiNextdotjs')
    expect(getTechnologyReactIcon('Nuxt Universal', ['tech-stack']).icon).toBe('SiNuxt')
    expect(getTechnologyReactIcon('Laravel Stack', ['tech-stack']).icon).toBe('SiLaravel')
    expect(getTechnologyReactIcon('React', ['javascript-frameworks']).icon).toBe('SiReact')
    expect(getTechnologyReactIcon('Vue.js', ['javascript-frameworks']).icon).toBe('SiVuedotjs')
    expect(getTechnologyReactIcon('Tailwind CSS', ['ui-frameworks']).icon).toBe('SiTailwindcss')
    expect(getTechnologyReactIcon('WordPress', ['cms']).icon).toBe('SiWordpress')
    expect(getTechnologyReactIcon('Shopify', ['ecommerce']).icon).toBe('SiShopify')
    expect(getTechnologyReactIcon('Stripe', ['miscellaneous', 'payment-processors']).icon).toBe(
      'SiStripe',
    )
    expect(getTechnologyReactIcon('Adyen', ['payment-processors']).icon).toBe('SiAdyen')
    expect(getTechnologyReactIcon('Grafana Faro', ['rum']).icon).toBe('SiGrafana')
    expect(getTechnologyReactIcon('Dynatrace RUM', ['rum']).icon).toBe('SiDynatrace')
    expect(getTechnologyReactIcon('Salesforce Data Cloud', ['customer-data-platform']).icon).toBe(
      'FaSalesforce',
    )
    expect(getTechnologyReactIcon('mParticle', ['customer-data-platform']).icon).toBe(
      'BrandMparticle',
    )
    expect(getTechnologyReactIcon('Ubuntu', ['operating-systems']).icon).toBe('SiUbuntu')
    expect(getTechnologyReactIcon('Windows Server', ['operating-systems']).icon).toBe('FaWindows')
    expect(getTechnologyReactIcon('Cloudways', ['paas']).icon).toBe('SiCloudways')
    expect(getTechnologyReactIcon('OneTrust', ['security', 'cookie-compliance']).icon).toBe(
      'BrandOnetrust',
    )
    expect(getTechnologyReactIcon('Cookiebot', ['security', 'cookie-compliance']).icon).toBe(
      'BrandCookiebot',
    )
    expect(getTechnologyReactIcon('Google Analytics', ['analytics']).icon).toBe('SiGoogleanalytics')
    expect(getTechnologyReactIcon('Google Fonts', ['font-scripts']).icon).toBe('SiGooglefonts')
    expect(getTechnologyReactIcon('Meta Pixel', ['analytics']).icon).toBe('SiMeta')
    expect(getTechnologyReactIcon('X Pixel', ['advertising']).icon).toBe('SiX')
    expect(getTechnologyReactIcon('Contentful', ['cms']).icon).toBe('SiContentful')
    expect(getTechnologyReactIcon('Yoast SEO', ['wordpress-plugins']).icon).toBe('SiYoast')
    expect(getTechnologyReactIcon('WPForms', ['wordpress-plugins']).icon).toBe('FaWpforms')
    expect(getTechnologyReactIcon('jsDelivr', ['cdn']).icon).toBe('SiJsdelivr')
    expect(getTechnologyReactIcon('Algolia', ['databases']).icon).toBe('SiAlgolia')
    expect(getTechnologyReactIcon('Font Awesome', ['primary-fonts']).icon).toBe('SiFontawesome')
    expect(getTechnologyReactIcon('FontAwesome Kit', ['font-scripts']).icon).toBe('SiFontawesome')
    expect(getTechnologyReactIcon('LaunchDarkly', ['feature-management']).icon).toBe(
      'BrandLaunchdarkly',
    )
    expect(
      getTechnologyReactIcon('CloudBees Feature Management', ['feature-management']).icon,
    ).toBe('SiCloudbees')
    expect(getTechnologyReactIcon('Docusaurus', ['static-site-generators']).icon).toBe(
      'SiDocusaurus',
    )
    expect(getTechnologyReactIcon('VitePress', ['static-site-generators']).icon).toBe('SiVitepress')
    expect(getTechnologyReactIcon('GitBook', ['static-site-generators']).icon).toBe('SiGitbook')
    expect(getTechnologyReactIcon('Mintlify', ['static-site-generators']).icon).toBe('SiMintlify')
    expect(getTechnologyReactIcon('Jira', ['issue-trackers']).icon).toBe('SiJira')
    expect(getTechnologyReactIcon('Linear', ['issue-trackers']).icon).toBe('SiLinear')
    expect(getTechnologyReactIcon('Rollbar', ['issue-trackers']).icon).toBe('SiRollbar')
    expect(getTechnologyReactIcon('Bugsnag', ['issue-trackers']).monogram).toBe('Bs')
    expect(getTechnologyReactIcon('Okta', ['authentication']).icon).toBe('SiOkta')
    expect(getTechnologyReactIcon('Keycloak', ['authentication']).icon).toBe('SiKeycloak')
    expect(getTechnologyReactIcon('FusionAuth', ['authentication']).icon).toBe('SiFusionauth')
    expect(getTechnologyReactIcon('YouTube Embed', ['video-players']).icon).toBe('SiYoutube')
    expect(getTechnologyReactIcon('Vimeo Player', ['video-players']).icon).toBe('SiVimeo')
    expect(getTechnologyReactIcon('Video.js', ['video-players']).icon).toBe('BrandVideojs')
    expect(getTechnologyReactIcon('Meilisearch', ['search-engines']).icon).toBe('SiMeilisearch')
    expect(getTechnologyReactIcon('Elasticsearch', ['search-engines']).icon).toBe('SiElasticsearch')
    expect(getTechnologyReactIcon('Typesense', ['search-engines']).icon).toBe('BrandTypesense')
    expect(getTechnologyReactIcon('FastAPI', ['web-frameworks']).icon).toBe('SiFastapi')
    expect(getTechnologyReactIcon('NestJS', ['web-frameworks']).icon).toBe('SiNestjs')
    expect(getTechnologyReactIcon('Koa', ['web-frameworks']).icon).toBe('SiKoa')
    expect(getTechnologyReactIcon('Cloudflare Cache', ['caching']).icon).toBe('SiCloudflare')
    expect(getTechnologyReactIcon('Supabase', ['databases']).icon).toBe('SiSupabase')
    expect(getTechnologyReactIcon('Vercel', ['paas']).icon).toBe('SiVercel')
    expect(getTechnologyReactIcon('Storybook', ['development']).icon).toBe('SiStorybook')
    expect(getTechnologyReactIcon('Ionic', ['mobile-frameworks']).icon).toBe('SiIonic')
    expect(getTechnologyReactIcon('Cloudinary', ['digital-asset-management']).icon).toBe(
      'SiCloudinary',
    )
    expect(getTechnologyReactIcon('Typeform', ['form-builders']).icon).toBe('SiTypeform')
    expect(getTechnologyReactIcon('Jotform', ['form-builders']).icon).toBe('BrandJotform')
    expect(getTechnologyReactIcon('phpBB', ['message-boards']).icon).toBe('SiPhpbb')
    expect(getTechnologyReactIcon('vBulletin', ['message-boards']).icon).toBe('SiVbulletin')
    expect(getTechnologyReactIcon('NodeBB', ['message-boards']).icon).toBe('SiNodebb')
    expect(getTechnologyReactIcon('Lemmy', ['message-boards']).icon).toBe('SiLemmy')
    expect(getTechnologyReactIcon('Discourse', ['message-boards', 'blogs']).icon).toBe(
      'SiDiscourse',
    )
    expect(getTechnologyReactIcon('XenForo', ['message-boards']).monogram).toBe('XF')
    expect(getTechnologyReactIcon('Flarum', ['message-boards']).monogram).toBe('Fl')
    expect(getTechnologyReactIcon('Twitch Embed', ['livestreaming']).icon).toBe('SiTwitch')
    expect(getTechnologyReactIcon('Agora', ['livestreaming']).icon).toBe('SiAgora')
    expect(getTechnologyReactIcon('LiveKit', ['livestreaming']).icon).toBe('SiLivekit')
    expect(getTechnologyReactIcon('Segment', ['segmentation']).icon).toBe('BrandSegment')
    expect(getTechnologyReactIcon('Braze', ['segmentation']).icon).toBe('BrandBraze')
    expect(getTechnologyReactIcon('Pendo', ['segmentation']).monogram).toBe('Pn')
    expect(getTechnologyReactIcon('Calendly', ['widgets']).icon).toBe('SiCalendly')
    expect(getTechnologyReactIcon('Trustpilot Widget', ['widgets']).icon).toBe('SiTrustpilot')
    expect(getTechnologyReactIcon('Elfsight', ['widgets']).monogram).toBe('Ef')
    expect(getTechnologyReactIcon('Flickr Embed', ['photo-galleries']).icon).toBe('SiFlickr')
    expect(getTechnologyReactIcon('Fancybox', ['photo-galleries']).monogram).toBe('FB')
    expect(getTechnologyReactIcon('PhotoSwipe', ['photo-galleries']).monogram).toBe('PS')
    expect(getTechnologyReactIcon('Yoast SEO', ['seo', 'wordpress-plugins']).icon).toBe('SiYoast')
    expect(getTechnologyReactIcon('Semrush', ['seo']).icon).toBe('SiSemrush')
    expect(getTechnologyReactIcon('Google Search Console', ['seo']).icon).toBe(
      'SiGooglesearchconsole',
    )
    expect(getTechnologyReactIcon('Astra', ['wordpress-themes']).icon).toBe('SiAstra')
    expect(getTechnologyReactIcon('Hello Elementor', ['wordpress-themes']).icon).toBe('SiElementor')
    expect(getTechnologyReactIcon('GeneratePress', ['wordpress-themes']).monogram).toBe('GP')
    expect(getTechnologyReactIcon('SurveyMonkey', ['surveys']).icon).toBe('SiSurveymonkey')
    expect(getTechnologyReactIcon('Qualtrics', ['surveys']).icon).toBe('SiQualtrics')
    expect(getTechnologyReactIcon('Google Maps', ['maps']).icon).toBe('SiGooglemaps')
    expect(getTechnologyReactIcon('Leaflet', ['maps']).icon).toBe('SiLeaflet')
    expect(getTechnologyReactIcon('MaxMind', ['geolocation']).icon).toBe('BrandMaxmind')
    expect(getTechnologyReactIcon('OVHcloud', ['hosting']).icon).toBe('SiOvh')
    expect(getTechnologyReactIcon('F5 BIG-IP', ['reverse-proxies']).icon).toBe('SiF5')

    // Adobe & Amazon & Oracle & IBM & Azure ecosystems
    expect(getTechnologyReactIcon('Adobe Fonts', ['primary-fonts']).icon).toBe('BrandAdobe')
    expect(getTechnologyReactIcon('Adobe Target', ['personalization']).icon).toBe('BrandAdobe')
    expect(getTechnologyReactIcon('Adobe Real-Time CDP', ['customer-data-platform']).icon).toBe(
      'BrandAdobe',
    )
    expect(getTechnologyReactIcon('Adobe Experience Platform Launch', ['tag-managers']).icon).toBe(
      'BrandAdobe',
    )
    expect(
      getTechnologyReactIcon('Adobe Experience Manager Assets', ['digital-asset-management']).icon,
    ).toBe('BrandAdobe')
    expect(getTechnologyReactIcon('Adobe Edge Web Fonts', ['font-scripts']).icon).toBe('BrandAdobe')
    expect(getTechnologyReactIcon('Amazon Advertising', ['advertising']).icon).toBe('FaAmazon')
    expect(getTechnologyReactIcon('Amazon Web Services', ['iaas']).icon).toBe('FaAws')
    expect(getTechnologyReactIcon('Amazon S3', ['hosting']).icon).toBe('FaAws')
    expect(getTechnologyReactIcon('Amazon CloudFront', ['cdn']).icon).toBe('FaAws')
    expect(getTechnologyReactIcon('Oracle Cloud Infrastructure', ['iaas']).icon).toBe('BrandOracle')
    expect(getTechnologyReactIcon('IBM Cloud', ['iaas']).icon).toBe('BrandIbm')
    expect(getTechnologyReactIcon('Microsoft Azure', ['iaas']).icon).toBe('BrandAzure')
    expect(getTechnologyReactIcon('Azure Front Door', ['reverse-proxies']).icon).toBe('BrandAzure')

    // Unknown user-imported custom technologies still gracefully fall back to category icons
    const unknownHost = getTechnologyReactIcon('UnknownCustomHost', ['hosting'])
    expect(unknownHost.icon).toBe('LuHardDrive')
    expect(unknownHost.monogram).toBeUndefined()
    const unknownCdn = getTechnologyReactIcon('UnknownCustomTool', ['cdn'])
    expect(unknownCdn.icon).toBe('LuGlobe')
    expect(unknownCdn.monogram).toBeUndefined()
  })

  it('gives every single technology across all 58 detection categories a dedicated logo (zero missing logos)', () => {
    const missing: string[] = []
    for (const file of CATEGORY_FINGERPRINT_FILES) {
      for (const tech of file.technologies) {
        const spec = getTechnologyReactIcon(tech.name, tech.categories)
        if (!hasDedicatedBrandLogo(tech.name, tech.categories)) {
          missing.push(`${file.category}:${tech.name} -> ${spec.icon}`)
        }
        const def = getBrandIconDef(spec.icon)
        expect(def, `Missing SVG definition for ${spec.icon} (${tech.name})`).toBeDefined()
        expect(def.children.length).toBeGreaterThan(0)
        expect(spec.color, `Missing color for ${tech.name}`).toMatch(/^#[0-9A-F]{6}$/i)
      }
    }
    expect(missing).toEqual([])
  })

  it('keeps custom emblem count in sync with docs and enforces WCAG AA (>= 4.5:1) contrast on all monogram badges', () => {
    expect(Object.keys(CUSTOM_BRAND_ICONS)).toHaveLength(73)
    expect(Object.keys(BRAND_MONOGRAMS)).toHaveLength(348)

    const lowContrast: string[] = []
    for (const [name, [, hex]] of Object.entries(BRAND_MONOGRAMS)) {
      const ratio = contrastRatioAgainstWhite(hex)
      if (ratio < 4.5) {
        lowContrast.push(`${name} (${hex}: ${ratio.toFixed(2)}:1)`)
      }
    }
    expect(lowContrast).toEqual([])
  })
})
