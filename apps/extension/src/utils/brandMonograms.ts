// SPDX-License-Identifier: MIT

/**
 * Curated brand-color geometric monogram badges (`[monogram, hexColor]`) for
 * technologies whose logos are not distributed in `react-icons` or
 * `customBrandIcons.ts`. Ensures 100% of built-in signatures across all 51
 * categories render a distinct brand mark instead of a generic category icon.
 * All hex colors are chosen for strong contrast with white monogram lettering.
 */
export const BRAND_MONOGRAMS: Record<string, readonly [monogram: string, color: string]> = {
  // ab-testing (14)
  convert: ['Cv', '#E85525'],
  'crazy egg': ['CE', '#559E31'],
  intelligems: ['Ig', '#4F46E5'],
  shoplift: ['SL', '#111827'],
  varify: ['Vf', '#2563EB'],
  'webtrends optimize': ['WO', '#0F766E'],
  sitespect: ['SS', '#005A9C'],
  symplify: ['Sy', '#7C3AED'],
  conductrics: ['Cd', '#1D4ED8'],
  omniconvert: ['Oc', '#0EA5E9'],
  mida: ['Mi', '#6366F1'],
  freshmarketer: ['FM', '#16A34A'],
  'nelio a/b testing': ['NA', '#2563EB'],
  'a/b smartly': ['AB', '#0284C7'],

  // authentication (6)
  descope: ['Ds', '#0D9488'],
  'magic.link': ['Mg', '#6851FF'],
  supertokens: ['ST', '#EA580C'],
  frontegg: ['FE', '#4F46E5'],
  onelogin: ['OL', '#1C1F2A'],
  'ping identity': ['PI', '#B3282D'],

  // blogs (3)
  typecho: ['Tc', '#467B96'],
  'bear blog': ['Bb', '#1E293B'],
  'movable type': ['MT', '#0076BF'],

  // caching (4)
  'wp super cache': ['WS', '#21759B'],
  'wp fastest cache': ['WF', '#D97706'],
  'breeze cache': ['Bz', '#2C39BD'],
  flyingpress: ['FP', '#2563EB'],

  // cookie-compliance (14)
  didomi: ['Di', '#2962FF'],
  complianz: ['Cp', '#0284C7'],
  'cookie notice': ['CN', '#0F766E'],
  'borlabs cookie': ['BC', '#1E40AF'],
  axeptio: ['Ax', '#D97706'],
  termly: ['Tm', '#2563EB'],
  iubenda: ['Iu', '#16A34A'],
  'civic cookie control': ['CC', '#1D4ED8'],
  klaro: ['Kl', '#0D9488'],
  cookiefirst: ['CF', '#0369A1'],
  'cookie information': ['CI', '#1E3A8A'],
  sourcepoint: ['SP', '#E11D48'],
  ketch: ['Kt', '#6D28D9'],
  consentmanager: ['CM', '#0284C7'],

  // customer-data-platform (10)
  'bloomreach engagement': ['Br', '#002840'],
  'treasure data': ['TD', '#2563EB'],
  lytics: ['Ly', '#0EA5E9'],
  blueconic: ['BC', '#0066CC'],
  zeotap: ['Zt', '#4F46E5'],
  actioniq: ['AQ', '#0F172A'],
  amperity: ['Am', '#1D4ED8'],
  meiro: ['Mr', '#7C3AED'],
  'simon data': ['SD', '#0284C7'],
  'insider cdp': ['In', '#111827'],

  // development (1)
  redoc: ['Rd', '#2E5BFF'],

  // digital-asset-management (11)
  bynder: ['By', '#0088CC'],
  'acquia dam': ['Aq', '#0678BE'],
  canto: ['Ct', '#F97316'],
  uploadcare: ['Uc', '#CA8A04'],
  imagekit: ['IK', '#1A73E8'],
  sirv: ['Sv', '#0073E6'],
  filestack: ['FS', '#EF4444'],
  'scaleflex filerobot': ['SF', '#0F172A'],
  aprimo: ['Ap', '#4338CA'],
  celum: ['Cl', '#0D9488'],
  transloadit: ['Tl', '#1D4ED8'],

  // ecommerce (7)
  ecwid: ['Ec', '#0073E6'],
  snipcart: ['Sn', '#CA8A04'],
  saleor: ['Sa', '#28234A'],
  sylius: ['Sy', '#1ABB9C'],
  'zen cart': ['ZC', '#15803D'],
  oscommerce: ['oC', '#0284C7'],
  fastspring: ['FS', '#EA580C'],

  // feature-management (12)
  'split.io': ['Sp', '#E11D48'],
  statsig: ['St', '#194B7D'],
  flagsmith: ['Fs', '#6D28D9'],
  configcat: ['CC', '#EA580C'],
  unleash: ['Un', '#635BFF'],
  growthbook: ['GB', '#4F46E5'],
  vwo: ['VWO', '#6E2DFA'],
  'ab tasty': ['AT', '#2563EB'],
  kameleoon: ['Km', '#059669'],
  devcycle: ['DC', '#2563EB'],
  'harness feature flags': ['Hr', '#00ADE4'],
  eppo: ['Ep', '#7C3AED'],

  // font-scripts (8)
  fontdeck: ['Fd', '#334155'],
  'fonts.com': ['Fc', '#1E293B'],
  'cloud.typography': ['CT', '#0F172A'],
  myfonts: ['MF', '#0066CC'],
  'font squirrel': ['FS', '#7C3AED'],
  fontsource: ['Fs', '#6366F1'],
  fontisto: ['Fi', '#0284C7'],
  boxicons: ['Bx', '#4F46E5'],

  // form-builders (7)
  wufoo: ['Wf', '#DC2626'],
  'cognito forms': ['CF', '#0D9488'],
  paperform: ['Pf', '#0F766E'],
  formsite: ['Fs', '#1D4ED8'],
  '123formbuilder': ['123', '#0284C7'],
  formassembly: ['FA', '#2563EB'],
  basin: ['Bs', '#0F172A'],

  // geolocation (14)
  ipinfo: ['IP', '#1A73E8'],
  ipapi: ['ia', '#0284C7'],
  ipstack: ['is', '#1E3A8A'],
  ipgeolocation: ['IG', '#059669'],
  'abstract ip geolocation': ['Ab', '#2563EB'],
  geojs: ['GJ', '#0D9488'],
  'ip-api': ['iA', '#334155'],
  ipdata: ['id', '#4F46E5'],
  'db-ip': ['DB', '#0369A1'],
  ip2location: ['I2L', '#1D4ED8'],
  geoapify: ['Ga', '#059669'],
  geotargetly: ['GT', '#0284C7'],
  loqate: ['Lq', '#6D28D9'],
  smarty: ['Sm', '#2563EB'],

  // issue-trackers (4)
  bugzilla: ['Bz', '#DC2626'],
  mantisbt: ['Mt', '#15803D'],
  trac: ['Tr', '#B91C1C'],
  bugsnag: ['Bs', '#4949E4'],

  // javascript-libraries (4)
  'moment.js': ['Mo', '#0F766E'],
  'day.js': ['Dy', '#EA580C'],
  prism: ['Pr', '#2563EB'],
  'highlight.js': ['Hl', '#660000'],

  // live-chat (10)
  freshchat: ['FC', '#16A34A'],
  olark: ['Ol', '#0284C7'],
  gorgias: ['Gg', '#1E293B'],
  smartsupp: ['Ss', '#2563EB'],
  jivochat: ['Jv', '#16A34A'],
  'front chat': ['Fr', '#B91C1C'],
  userlike: ['Ul', '#059669'],
  'pure chat': ['PC', '#0EA5E9'],
  comm100: ['C1', '#0284C7'],
  liveperson: ['LP', '#EA580C'],

  // load-balancers (6)
  'kemp loadmaster': ['Kp', '#005A9C'],
  'a10 thunder adc': ['A10', '#1E293B'],
  'radware alteon': ['Rw', '#0072CE'],
  'barracuda load balancer': ['Br', '#0066B2'],
  'avi networks (nsx alb)': ['Av', '#2563EB'],
  metallb: ['ML', '#334155'],

  // maps (1)
  'deck.gl': ['Dk', '#0F172A'],

  // marketing-automation (3)
  activecampaign: ['AC', '#356AE6'],
  'customer.io': ['Ci', '#2D6A4F'],
  drip: ['Dr', '#7C3AED'],

  // mobile-frameworks (5)
  'onsen ui': ['On', '#E11D48'],
  taro: ['Tr', '#1D4ED8'],
  'uni-app': ['Un', '#16A34A'],
  'konsta ui': ['Ku', '#0284C7'],
  ratchet: ['Rt', '#475569'],

  // page-builders (11)
  wpbakery: ['WB', '#0284C7'],
  'beaver builder': ['BB', '#2563EB'],
  'bricks builder': ['Bk', '#CA8A04'],
  'oxygen builder': ['Ox', '#6D28D9'],
  brizy: ['Bz', '#D946EF'],
  unbounce: ['Ub', '#2563EB'],
  instapage: ['Ip', '#0284C7'],
  leadpages: ['Lp', '#4F46E5'],
  shogun: ['Sh', '#111827'],
  gempages: ['GP', '#16A34A'],
  pagefly: ['PF', '#2563EB'],

  // payment-processors (2)
  'checkout.com': ['Ck', '#0B5FFF'],
  worldpay: ['Wp', '#DC2626'],

  // performance (10)
  nitropack: ['NP', '#4F46E5'],
  autoptimize: ['Ao', '#059669'],
  'w3 total cache': ['W3', '#1E3A8A'],
  partytown: ['Pt', '#0284C7'],
  quicklink: ['QL', '#2563EB'],
  'instant.page': ['Ip', '#0F172A'],
  lazysizes: ['Lz', '#475569'],
  'speculation rules api': ['SR', '#1D4ED8'],
  speedcurve: ['SC', '#16A34A'],
  raygun: ['Rg', '#0284C7'],

  // personalization (11)
  monetate: ['Mn', '#E11D48'],
  nosto: ['Ns', '#0F172A'],
  qubit: ['Qb', '#2563EB'],
  'constructor.io': ['Cs', '#4F46E5'],
  richrelevance: ['RR', '#0284C7'],
  certona: ['Ct', '#0D9488'],
  barilliance: ['Bl', '#1D4ED8'],
  mutiny: ['Mt', '#6D28D9'],
  ninetailed: ['Nt', '#4F46E5'],
  uniform: ['Uf', '#DC2626'],
  synerise: ['Sy', '#0284C7'],

  // primary-colors (1)
  'open color': ['OC', '#2563EB'],

  // primary-fonts (3)
  fontshare: ['FS', '#111827'],
  'inter font': ['In', '#1E293B'],
  'quicksand font': ['Qs', '#7C3AED'],

  // reverse-proxies (4)
  squid: ['Sq', '#0F766E'],
  bunkerweb: ['BW', '#1E3A8A'],
  krakend: ['KD', '#1D4ED8'],
  tyk: ['Tk', '#6D28D9'],

  // rum (4)
  'debugbear rum': ['DB', '#0284C7'],
  'catchpoint rum': ['CP', '#EA580C'],
  atatus: ['At', '#16A34A'],
  'boomerang.js': ['Bm', '#0096D6'],

  // search-engines (11)
  coveo: ['Cv', '#EA580C'],
  swiftype: ['Sw', '#2563EB'],
  searchspring: ['SS', '#0284C7'],
  klevu: ['Kl', '#7C3AED'],
  'yext search': ['Yx', '#0F172A'],
  cludo: ['Cl', '#2563EB'],
  searchstax: ['SX', '#0066CC'],
  addsearch: ['AS', '#059669'],
  pagefind: ['Pf', '#1E293B'],
  'lunr.js': ['Ln', '#0F766E'],
  'fuse.js': ['Fs', '#EA580C'],

  // security (6)
  'human (perimeterx)': ['HM', '#111827'],
  modsecurity: ['MS', '#B91C1C'],
  'arkose labs': ['AL', '#1E3A8A'],
  cookieyes: ['CY', '#1863DC'],
  trustarc: ['TA', '#0284C7'],
  usercentrics: ['UC', '#0045A5'],

  // static-site-generators (3)
  publii: ['Pb', '#2563EB'],
  lume: ['Lm', '#0F172A'],
  antora: ['An', '#0D9488'],

  // surveys (12)
  medallia: ['Md', '#0038A8'],
  usabilla: ['Us', '#0284C7'],
  delighted: ['Dl', '#0F172A'],
  survicate: ['Sv', '#4F46E5'],
  qualaroo: ['Qr', '#2563EB'],
  alchemer: ['Al', '#0072CE'],
  sprig: ['Sg', '#059669'],
  wootric: ['Wt', '#0284C7'],
  refiner: ['Rf', '#4F46E5'],
  asknicely: ['AN', '#16A34A'],
  mopinion: ['Mp', '#0D9488'],
  opinionlab: ['OL', '#1D4ED8'],

  // tag-managers (10)
  'piwik pro tag manager': ['PP', '#1D4ED8'],
  'commanders act': ['CA', '#0F172A'],
  ensighten: ['En', '#0066CC'],
  snowplow: ['SP', '#6638B8'],
  jitsu: ['Jt', '#4F46E5'],
  freshpaint: ['FP', '#2563EB'],
  'qubit opentag': ['QO', '#1D4ED8'],
  'signal tag management': ['Sg', '#0284C7'],
  opentag: ['OT', '#334155'],
  observepoint: ['OP', '#0369A1'],

  // video-players (11)
  plyr: ['Pl', '#00B3FF'],
  'hls.js': ['HLS', '#DC2626'],
  'dash.js': ['Ds', '#2563EB'],
  'jw player': ['JW', '#E11D48'],
  brightcove: ['BC', '#0284C7'],
  kaltura: ['Ka', '#0096C7'],
  'bitmovin player': ['Bm', '#0077CC'],
  'shaka player': ['Sh', '#4F46E5'],
  clappr: ['Cl', '#111827'],
  flowplayer: ['FP', '#0284C7'],
  vidyard: ['Vy', '#16A34A'],

  // web-servers (3)
  tengine: ['Te', '#EA580C'],
  'phusion passenger': ['PP', '#DC2626'],
  cherokee: ['Ch', '#B91C1C'],

  // wordpress-plugins (8)
  'contact form 7': ['CF7', '#0284C7'],
  'advanced custom fields': ['ACF', '#059669'],
  'slider revolution': ['SR', '#DC2626'],
  monsterinsights: ['MI', '#2563EB'],
  wpml: ['WP', '#0F766E'],
  polylang: ['PL', '#1D4ED8'],
  smush: ['Sm', '#0284C7'],
  'all in one seo': ['SEO', '#1D4ED8'],
}
