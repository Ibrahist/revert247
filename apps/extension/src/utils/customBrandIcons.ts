// SPDX-License-Identifier: MIT
import type { ReactIconDef } from './reactIconsData.js'

/**
 * Minimal geometric brand emblems for major companies and platforms not shipped
 * by `react-icons` (`si`, `fa6`, `di`), such as Adobe, Oracle, IBM, Azure, and
 * leading web infrastructure/SaaS tools. All vectors are 100% local inline SVGs.
 */
export const CUSTOM_BRAND_ICONS = {
  // Adobe — geometric A-frame ribbon polygon
  BrandAdobe: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M14.86 2H23v20L14.86 2zM9.14 2H1v20L9.14 2zM12 9.42L17.18 22h-3.42l-1.56-4H8.95L12 9.42z',
        },
      },
    ],
  },
  // Oracle — iconic rounded capsule ring
  BrandOracle: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M7.5 6h9a6 6 0 1 1 0 12h-9a6 6 0 1 1 0-12zm0 2.6a3.4 3.4 0 1 0 0 6.8h9a3.4 3.4 0 1 0 0-6.8h-9z',
        },
      },
    ],
  },
  // IBM — iconic horizontal-striped emblem
  BrandIbm: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M1 5.5h5v1.4H1zm6.2 0h5.4c1.3 0 2.2.5 2.4 1.4H7.2zm8.8 0h3l.6 1.4h-3.6zm4.5 0h2.5v1.4h-2.5zM2.3 8h2.4v1.4H2.3zm6.2 0h6.6c0 .6-.2 1-.6 1.4H8.5zm7.5 0h7v1.4h-7zM2.3 10.5h2.4v1.4H2.3zm6.2 0h5.8c.4.3.7.8.8 1.4H8.5zm7.5 0h2.4l1.1 1.4H16zm4.6 0H23v1.4h-2.4zM2.3 13h2.4v1.4H2.3zm6.2 0h6.7c-.1.6-.4 1.1-.9 1.4H8.5zm7.5 0h2.2v1.4H16zm2.9 0h1.4l-.7 1.4zm1.9 0H23v1.4h-2.2zM1 15.6h5V17H1zm6.2 0h6.6c-.8.9-1.9 1.4-3.3 1.4H7.2zm8.8 0h2.2V17H16zm4.8 0H23V17h-2.2z',
        },
      },
    ],
  },
  // Microsoft Azure — geometric A-prism
  BrandAzure: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M13.05 2.5L4.8 18.6H1.5l5.95-11.2 5.6-4.9zm.95 1.3l-3.9 10.5 7.45 4.35L6.2 20.5h16.3L14 3.8z',
        },
      },
    ],
  },
  // Tencent Cloud — stylized geometric cloud wing
  BrandTencent: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M18.2 10.2a5.5 5.5 0 0 0-10.6-1.4A4.6 4.6 0 0 0 6.6 18h11.1a4.1 4.1 0 0 0 .5-7.8zm-.5 5.6H6.8a2.4 2.4 0 0 1-.2-4.8l1.4-.1.4-1.3a3.3 3.3 0 0 1 6.4.8l.2 1.2 1.2.1a1.9 1.9 0 0 1 1.5 4.1z',
        },
      },
    ],
  },
  // OneTrust — split leaf/ring emblem
  BrandOnetrust: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3.2a6.8 6.8 0 0 1 6.7 5.6h-4.1a2.8 2.8 0 1 0 0 2.4h4.1A6.8 6.8 0 1 1 12 5.2z',
        },
      },
    ],
  },
  // Cookiebot — dotted ring mark
  BrandCookiebot: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.5 9.5 0 0 0 12 2.5zm0 3.2a6.3 6.3 0 1 1-6.3 6.3 6.3 6.3 0 0 1 6.3-6.3z',
        },
      },
      { tag: 'circle', attr: { cx: '12', cy: '12', r: '2.5' } },
    ],
  },
  // LaunchDarkly — geometric flag/beam mark
  BrandLaunchdarkly: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'path', attr: { d: 'M4 3.5h4.2v13.2h9.6V20.5H4V3.5zm8.2 2.2L20.5 11l-8.3 5.3V5.7z' } },
    ],
  },
  // Segment — curved arc with inner bars
  BrandSegment: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2.5A9.5 9.5 0 0 0 3.1 8.8h6.1l2.8-2.8a1.2 1.2 0 0 1 1.7 1.7L10.3 11H2.6a9.6 9.6 0 0 0 0 2h11.1l3.4-3.4a1.2 1.2 0 1 1 1.7 1.7l-4 4h6.1A9.5 9.5 0 0 1 12 21.5a9.5 9.5 0 0 1-8.9-6.3h6.8l2.5-2.5H2.5A9.5 9.5 0 0 1 12 2.5z',
        },
      },
    ],
  },
  // Amplitude — wave inside circle
  BrandAmplitude: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.2 14.5h-2.1l-.7-2.2H9.6l-.7 2.2H6.8L10.4 7h1.9l2.9 9.5zm-4.9-4.1h1.8l-.9-2.9-.9 2.9z',
        },
      },
    ],
  },
  // Klaviyo — iconic notched-flag pennant
  BrandKlaviyo: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [{ tag: 'path', attr: { d: 'M2.5 5.5h19L16.2 12l5.3 6.5h-19V5.5z' } }],
  },
  // Optimizely — stacked geometric chevron/O
  BrandOptimizely: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.5 9.5 0 0 0 12 2.5zm0 4.2a5.3 5.3 0 1 1-5.3 5.3 5.3 5.3 0 0 1 5.3-5.3z',
        },
      },
      { tag: 'path', attr: { d: 'M12 8.7l3.6 3.3-3.6 3.3-3.6-3.3L12 8.7z' } },
    ],
  },
  // Varnish Cache — bold V prism
  BrandVarnish: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [{ tag: 'path', attr: { d: 'M2.5 4h4.4l5.1 11.4L17.1 4h4.4L13.7 20h-3.4L2.5 4z' } }],
  },
  // HAProxy — balanced routing nodes
  BrandHaproxy: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'path', attr: { d: 'M3 4h4v16H3V4zm14 0h4v16h-4V4zM7 10.2h10v3.6H7v-3.6z' } },
    ],
  },
  // LiteSpeed — lightning bolt prism
  BrandLitespeed: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [{ tag: 'path', attr: { d: 'M13.5 2L4.5 13.2h6.2L9.5 22l10-11.5h-6.1L13.5 2z' } }],
  },
  // hCaptcha — 3x3 modular tiles mark
  BrandHcaptcha: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M3 3h5v5H3zm6.5 0h5v5h-5zM16 3h5v5h-5zM3 9.5h5v5H3zm6.5 0h5v5h-5zm6.5 0h5v5h-5zM9.5 16h5v5h-5zm6.5 0h5v5h-5z',
        },
      },
    ],
  },
  // DataDome — geometric double-D shield
  BrandDatadome: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M4 3h8.5A8.5 8.5 0 0 1 21 11.5v1A8.5 8.5 0 0 1 12.5 21H4V3zm4 3.6v10.8h4.5a4.9 4.9 0 0 0 4.9-4.9v-1a4.9 4.9 0 0 0-4.9-4.9H8z',
        },
      },
    ],
  },
  // Imperva — diamond security prism
  BrandImperva: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M12 2L22 12 12 22 2 12 12 2zm0 4.5L6.5 12 12 17.5 17.5 12 12 6.5z' },
      },
    ],
  },
  // Sucuri — security leaf-shield
  BrandSucuri: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2l8.5 3.6v5.9c0 5.1-3.6 9.3-8.5 10.5-4.9-1.2-8.5-5.4-8.5-10.5V5.6L12 2zm0 4.4l-4.5 5.6 4.5 5.6 4.5-5.6L12 6.4z',
        },
      },
    ],
  },
  // Criteo — bold C arc
  BrandCriteo: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M18.6 6.8A8.2 8.2 0 1 0 18.6 17.2l-2.6-2.5a4.6 4.6 0 1 1 0-5.4l2.6-2.5z' },
      },
    ],
  },
  // Taboola — bold T + arc
  BrandTaboola: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M4 4.5h16v3.4h-6.2V16h-3.6V7.9H4V4.5zm2 13.1c2.1 1.6 4 2.4 6 2.4s3.9-.8 6-2.4l-1.5-2c-1.5 1.1-3 1.7-4.5 1.7s-3-.6-4.5-1.7l-1.5 2z',
        },
      },
    ],
  },
  // Outbrain — orbital O mark
  BrandOutbrain: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 3.6a5.4 5.4 0 1 1-5.4 5.4A5.4 5.4 0 0 1 12 6.6z',
        },
      },
      { tag: 'circle', attr: { cx: '18.8', cy: '5.2', r: '2.2' } },
    ],
  },
  // Jotform — angled pencil/square
  BrandJotform: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M16.8 3.2l4 4L9.2 18.8l-5.5 1.5 1.5-5.5L16.8 3.2zm-1.4 4.2l-7.8 7.8-.6 2.2 2.2-.6 7.8-7.8-1.6-1.6z',
        },
      },
    ],
  },
  // Tally — iconic diagonal tally marks
  BrandTally: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M4.5 4h3v16h-3zm5.2 0h3v16h-3zm5.2 0h3v16h-3zM2.5 15.8l18.5-8.2 1.2 2.7-18.5 8.2z',
        },
      },
    ],
  },
  // Imgix — geometric aperture i
  BrandImgix: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'circle', attr: { cx: '12', cy: '5.5', r: '2.6' } },
      { tag: 'path', attr: { d: 'M9.6 10h4.8v11H9.6V10z' } },
    ],
  },
  // Typesense — geometric chevron T
  BrandTypesense: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M3.5 4h17v3.8h-6.6V20h-3.8V7.8H3.5V4zm12.8 9.2l4.2 3.4-4.2 3.4v-6.8z' },
      },
    ],
  },
  // Mux — sharp wave M
  BrandMux: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M2.5 18.5V5.5h3.8L12 13.2l5.7-7.7h3.8v13h-3.6V11l-4.5 6h-2.8l-4.5-6v7.5H2.5z' },
      },
    ],
  },
  // Video.js — clean rounded video screen with play triangle
  BrandVideojs: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M4 4.5h16A2.5 2.5 0 0 1 22.5 7v10a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 17V7A2.5 2.5 0 0 1 4 4.5zm5.8 4.1v6.8L16 12 9.8 8.6z',
        },
      },
    ],
  },
  // MaxMind — geometric M pin
  BrandMaxmind: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8zm-3.5 10.5V7.5h2l1.5 2.2 1.5-2.2h2v5h-1.8V10l-1.7 2.4-1.7-2.4v2.5H8.5z',
        },
      },
    ],
  },
  // SiteGround — geometric S ribbon
  BrandSiteground: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M17.8 6.4A7.6 7.6 0 0 0 6.2 7.2c-1.8 2.2-.8 5.2 2.2 6l4.6 1.2c1.4.4 1.8 1.6 1 2.6a4.2 4.2 0 0 1-6.2.1l-2.5 2.4a7.6 7.6 0 0 0 11.7-.4c1.8-2.2.9-5.3-2.1-6.1l-4.6-1.2c-1.4-.4-1.8-1.5-1-2.5a4.1 4.1 0 0 1 6-.3l2.5-2.6z',
        },
      },
    ],
  },
  // Bluehost — iconic 3x3 blue squares grid
  BrandBluehost: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M3 3h5v5H3zm6.5 0h5v5h-5zM16 3h5v5h-5zM3 9.5h5v5H3zm6.5 0h5v5h-5zm6.5 0h5v5h-5zM3 16h5v5H3zm6.5 0h5v5h-5zm6.5 0h5v5h-5z',
        },
      },
    ],
  },
  // DreamHost — crescent moon + orbit
  BrandDreamhost: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'path', attr: { d: 'M14.5 3.2A8.8 8.8 0 1 0 20.8 15a7 7 0 1 1-6.3-11.8z' } },
      { tag: 'circle', attr: { cx: '17.2', cy: '7.2', r: '2.1' } },
    ],
  },
  // Braze — geometric looped B
  BrandBraze: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M5 3.5h8.2a4.4 4.4 0 0 1 2.7 7.9 4.7 4.7 0 0 1-2.3 9.1H5v-17zm3.5 3.1v3.6h4.1a1.8 1.8 0 1 0 0-3.6H8.5zm0 6.5v4.3h4.8a2.1 2.1 0 1 0 0-4.3H8.5z',
        },
      },
    ],
  },
  // Crisp — iconic rounded chat bubble
  BrandCrisp: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M4.2 3.5h15.6A2.2 2.2 0 0 1 22 5.7v10.2a2.2 2.2 0 0 1-2.2 2.2h-8.2l-5.2 3.4v-3.4H4.2A2.2 2.2 0 0 1 2 15.9V5.7a2.2 2.2 0 0 1 2.2-2.2zm3.5 5.4v2.6h8.6V8.9H7.7z',
        },
      },
    ],
  },
  // Drift — angled motion D
  BrandDrift: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M5 4h7.5A8 8 0 0 1 12.5 20H5V4zm3.8 3.6v8.8h3.7a4.4 4.4 0 0 0 0-8.8H8.8z' },
      },
    ],
  },
  // Tidio — chat bubble with spark dot
  BrandTidio: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 3C6.8 3 2.5 6.8 2.5 11.5c0 2.4 1.1 4.6 2.9 6.1L4 21.5l4.4-1.5c1.1.3 2.3.5 3.6.5 5.2 0 9.5-3.8 9.5-8.5S17.2 3 12 3zm-3.5 9.8a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8zm3.5 0a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8zm3.5 0a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z',
        },
      },
    ],
  },
  // Tawk.to — stylized chat bubble with beak
  BrandTawkto: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2.8A8.5 8.5 0 0 0 3.5 11.3c0 2.7 1.3 5.2 3.4 6.8L5.5 21.5l4.3-1.6c.7.2 1.4.3 2.2.3a8.5 8.5 0 1 0 0-17.4zm-2.8 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5.6 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z',
        },
      },
    ],
  },
  // Mollie — smooth geometric M arches
  BrandMollie: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M2.5 18V10.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2V18h-3.4v-7.2a1.6 1.6 0 0 0-3.2 0V18H9.5v-7.2a1.6 1.6 0 0 0-3.2 0V18H2.5z',
        },
      },
    ],
  },
  // Affirm — iconic rising arc
  BrandAffirm: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M3 16.5A11 11 0 0 1 21 10l-2.6 2.1a7.8 7.8 0 0 0-12.6 4.4H3zm7.4 1.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0z',
        },
      },
    ],
  },
  // Paystack — iconic stacked blue bars
  BrandPaystack: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M3 4.5h18v3H3v-3zm0 4.8h18v3H3v-3zm0 4.8h18v3H3v-3zm0 4.8h11v3H3v-3z' },
      },
    ],
  },
  // Flutterwave — stylized layered wing arcs
  BrandFlutterwave: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M4 7.5C8 4 14 4 20 8.5c-4.5.4-8.5 1.8-12 4.2L4 7.5zm2 6.8c4.2-2.6 9-3.6 14-2.8-3.8 3.2-8.2 5.4-13.2 6.5L6 14.3z',
        },
      },
    ],
  },
  // Chargebee — geometric hexagon C
  BrandChargebee: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2L20.7 7v10L12 22 3.3 17V7L12 2zm0 4.1L7 9v6l5 2.9 4.5-2.6-1.8-1.8L12 15l-2.7-1.6v-2.8L12 9l2.7 1.5 1.8-1.8L12 6.1z',
        },
      },
    ],
  },
  // Recurly — bold geometric R loop
  BrandRecurly: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M5 3.5h8.4a5.4 5.4 0 0 1 2.2 10.3L19.5 20.5h-4.2l-3.4-6H8.6v6H5v-17zm3.6 3.3v4.5h4.5a2.25 2.25 0 0 0 0-4.5H8.6z',
        },
      },
    ],
  },
  // Rank Math — rising analytics bar emblem
  BrandRankmath: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M3.5 14h3.8v6.5H3.5V14zm6.6-4.5h3.8v11h-3.8v-11zm6.6-6h3.8v17h-3.8v-17z' },
      },
    ],
  },
  // Wordfence — geometric W-shield
  BrandWordfence: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2l8.5 3.5v6c0 5-3.6 9.3-8.5 10.5-4.9-1.2-8.5-5.5-8.5-10.5v-6L12 2zm-4.4 6.2l1.8 7.2h1.9l1-4.1 1 4.1h1.9l1.8-7.2h-2l-.9 4.2-1-4.2h-1.8l-1 4.2-.9-4.2H7.6z',
        },
      },
    ],
  },
  // Gravity Forms — hexagonal G mark
  BrandGravityforms: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2L20.5 7v10L12 22 3.5 17V7L12 2zm0 5.2a4.8 4.8 0 1 0 4.8 4.8v-1.2H12v2.4h2.1A2.4 2.4 0 1 1 12 9.6c.8 0 1.5.4 1.9 1l1.9-1.4A4.8 4.8 0 0 0 12 7.2z',
        },
      },
    ],
  },
  // Divi — circular D badge
  BrandDivi: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-3.4 5h3.9a5 5 0 0 1 0 10H8.6V7zm2.5 2.4v5.2h1.4a2.6 2.6 0 0 0 0-5.2h-1.4z',
        },
      },
    ],
  },
  // Jetpack — circle with opposing lightning triangles
  BrandJetpack: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-.8 11.4H6.5l4.7-8.2v8.2zm1.6-2.8h4.7l-4.7 8.2v-8.2z',
        },
      },
    ],
  },
  // Akismet — shield A mark
  BrandAkismet: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M12 2.5L3 20.5h4.1l1.7-3.6h6.4l1.7 3.6H21L12 2.5zm0 6.5l2 4.6h-4l2-4.6z' },
      },
    ],
  },
  // Memcached — diamond cache mark
  BrandMemcached: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2L22 12 12 22 2 12 12 2zm-4 13.5v-7h2.2l1.8 2.8 1.8-2.8H16v7h-2.1v-3.7L12 14.5l-1.9-2.7v3.7H8z',
        },
      },
    ],
  },
  // Lighttpd — geometric light flame
  BrandLighttpd: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2c3.5 4.2 6.5 7.7 6.5 11.8a6.5 6.5 0 1 1-13 0C5.5 9.7 8.5 6.2 12 2zm0 15.2a2.8 2.8 0 0 0 2.8-2.8c0-1.6-1.2-3.2-2.8-5.1-1.6 1.9-2.8 3.5-2.8 5.1a2.8 2.8 0 0 0 2.8 2.8z',
        },
      },
    ],
  },
  // Parcel — isometric cube box
  BrandParcel: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2.2l8.5 4.9v9.8L12 21.8 3.5 16.9V7.1L12 2.2zm0 2.4L6.1 8l5.9 3.4L17.9 8 12 4.6zm-6.5 5.2v5.8l5.5 3.2v-5.8L5.5 9.8zm13 0l-5.5 3.2v5.8l5.5-3.2V9.8z',
        },
      },
    ],
  },
  // Monaco Editor — crisp code editor brackets
  BrandMonaco: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M16.5 2.5L21 4.8v14.4l-4.5 2.3-8.7-7.2L4.2 17 2.5 15.6V8.4L4.2 7l3.6 2.7 8.7-7.2zm-.4 5.2l-5 4.3 5 4.3V7.7z',
        },
      },
    ],
  },
  // Heap — angled geometric prism
  BrandHeap: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'path', attr: { d: 'M12 2.5L21.5 19H2.5L12 2.5zm0 6.2L7.5 16.2h9L12 8.7z' } },
    ],
  },
  // LogRocket — play circle rocket emblem
  BrandLogrocket: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2.3 6.2l7.2 3.8-7.2 3.8V8.2z' },
      },
    ],
  },
  // Stytch — geometric stepped S
  BrandStytch: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [{ tag: 'path', attr: { d: 'M6 4h12v3.6H9.6v2.6H18v9.8H6v-3.6h8.4v-2.6H6V4z' } }],
  },
  // WorkOS — triple diamond W
  BrandWorkos: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M2.5 5.5h3.6l2.5 8.8 2.4-8.8h2l2.4 8.8 2.5-8.8h3.6l-4.3 13h-3.4L12 11.4 10.2 18.5H6.8l-4.3-13z',
        },
      },
    ],
  },
  // Kinde — bold geometric K
  BrandKinde: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M5 3.5h3.8v7.1l6.6-7.1h4.8l-7.2 7.7 7.6 9.3h-4.9l-5.5-6.9-1.4 1.5v5.4H5v-17z' },
      },
    ],
  },
  // NextAuth.js / Auth.js — dual-tone security shield
  BrandNextauth: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2l8.5 3.6v6c0 5.1-3.6 9.4-8.5 10.6-4.9-1.2-8.5-5.5-8.5-10.6v-6L12 2zm0 4.2v12.2c2.9-1 5-3.9 5-7.2V7.8L12 6.2z',
        },
      },
    ],
  },
  // Tealium — geometric T dot-grid
  BrandTealium: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'circle', attr: { cx: '5.5', cy: '6', r: '2.2' } },
      { tag: 'circle', attr: { cx: '12', cy: '6', r: '2.2' } },
      { tag: 'circle', attr: { cx: '18.5', cy: '6', r: '2.2' } },
      { tag: 'circle', attr: { cx: '12', cy: '12.2', r: '2.2' } },
      { tag: 'circle', attr: { cx: '12', cy: '18.4', r: '2.2' } },
    ],
  },
  // mParticle — geometric M data orb
  BrandMparticle: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-4.5 14V8h2.3l2.2 3.5L14.2 8h2.3v8h-2.1v-4.4L12 15.2l-2.4-3.6V16H7.5z',
        },
      },
    ],
  },
  // RudderStack — geometric compass R
  BrandRudderstack: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M4 4h11a5 5 0 0 1 1.6 9.7L20 20h-4.2l-3-5.8H7.8V20H4V4zm3.8 3.2v3.8h6.6a1.9 1.9 0 0 0 0-3.8H7.8z',
        },
      },
    ],
  },
  // Hightouch — split H bars
  BrandHightouch: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'path', attr: { d: 'M4 3.5h4.2v6.8h7.6V3.5H20v17h-4.2v-6.8H8.2v6.8H4v-17z' } },
    ],
  },
  // Dynamic Yield — geometric Y prism
  BrandDynamicyield: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'path', attr: { d: 'M3.5 4h4.4l4.1 6.8L16.1 4h4.4l-6.6 10.2V20h-3.8v-5.8L3.5 4z' } },
    ],
  },
  // Catppuccin — stylized cat-ear crescent
  BrandCatppuccin: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M6 4l3 3.5a7.5 7.5 0 0 1 6 0L18 4l1 5.5a7.5 7.5 0 1 1-14 0L6 4zm3.5 9a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zm5 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z',
        },
      },
    ],
  },
  // Dracula — minimalist fang crest
  BrandDracula: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2.5C6.8 2.5 3 6.4 3 11.4c0 3.7 2.2 6.8 5.5 8.1l1.2-3.5 2.3 1.4 2.3-1.4 1.2 3.5c3.3-1.3 5.5-4.4 5.5-8.1 0-5-3.8-8.9-9-8.9zm-3 8.8a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8zm6 0a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z',
        },
      },
    ],
  },
  // Nord — Arctic twin mountain peaks
  BrandNord: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M2 19L9.5 5.5 14 13.4l2.5-4.1L22 19H2zm7.5-7.6L6.6 16.4h6l-3.1-5z' },
      },
    ],
  },
  // cdnjs — cloud brackets
  BrandCdnjs: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M9.2 6.5L3.5 12l5.7 5.5 1.9-2-3.6-3.5 3.6-3.5-1.9-2zm5.6 0l-1.9 2 3.6 3.5-3.6 3.5 1.9 2 5.7-5.5-5.7-5.5z',
        },
      },
    ],
  },
  // HTTP/3 — triple speed chevrons
  BrandHttp3: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M3 6.5l5.5 5.5L3 17.5V14l2-2-2-2V6.5zm6.5 0L15 12l-5.5 5.5V14l2-2-2-2V6.5zm6.5 0L21.5 12 16 17.5V14l2-2-2-2V6.5z',
        },
      },
    ],
  },
  // HSTS — padlock shield
  BrandHsts: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2a5 5 0 0 0-5 5v3H5.5A1.5 1.5 0 0 0 4 11.5v8.5A2 2 0 0 0 6 22h12a2 2 0 0 0 2-2v-8.5A1.5 1.5 0 0 0 18.5 10H17V7a5 5 0 0 0-5-5zm-2.5 8V7a2.5 2.5 0 0 1 5 0v3h-5zm2.5 3.2a1.8 1.8 0 0 1 1 3.3V19h-2v-2.5a1.8 1.8 0 0 1 1-3.3z',
        },
      },
    ],
  },
  // Content Security Policy — verified policy shield
  BrandCsp: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: {
          d: 'M12 2l8.5 3.5v6c0 5.1-3.6 9.3-8.5 10.5-4.9-1.2-8.5-5.4-8.5-10.5v-6L12 2zm-1.1 13.1l5.4-5.4-1.7-1.7-3.7 3.7-1.7-1.7-1.7 1.7 3.4 3.4z',
        },
      },
    ],
  },
  // OKLCH — overlapping color gamut circles
  BrandOklch: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      { tag: 'circle', attr: { cx: '12', cy: '8', r: '4.6', opacity: '0.9' } },
      { tag: 'circle', attr: { cx: '8.3', cy: '14.5', r: '4.6', opacity: '0.65' } },
      { tag: 'circle', attr: { cx: '15.7', cy: '14.5', r: '4.6', opacity: '0.45' } },
    ],
  },
  // Prefers Color Scheme — split contrast circle
  BrandPrefersColorScheme: {
    viewBox: '0 0 24 24',
    stroke: false,
    children: [
      {
        tag: 'path',
        attr: { d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 2.6v14.8A7.4 7.4 0 0 1 12 4.6z' },
      },
    ],
  },
} as const satisfies Record<string, ReactIconDef>

export type CustomBrandIconName = keyof typeof CUSTOM_BRAND_ICONS
