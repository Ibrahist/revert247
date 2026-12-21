// SPDX-License-Identifier: MIT

/**
 * Contrast-checked monogram badges (`[monogram, hexColor]`) for technologies
 * whose logos are not distributed in `react-icons` or `customBrandIcons.ts`.
 * Ensures 100% of built-in signatures across all 52 categories render a
 * distinct monogram mark instead of a generic category icon. Every hex color
 * is verified by unit tests to achieve >= 4.5:1 WCAG AA contrast against white.
 */
export const BRAND_MONOGRAMS: Record<string, readonly [monogram: string, color: string]> = {
  // ab-testing (14)
  convert: ['Cv', '#C2410C'],
  'crazy egg': ['CE', '#3B7A1E'],
  intelligems: ['Ig', '#4F46E5'],
  shoplift: ['SL', '#111827'],
  varify: ['Vf', '#2563EB'],
  'webtrends optimize': ['WO', '#0F766E'],
  sitespect: ['SS', '#005A9C'],
  symplify: ['Sy', '#7C3AED'],
  conductrics: ['Cd', '#1D4ED8'],
  omniconvert: ['Oc', '#0369A1'],
  mida: ['Mi', '#4F46E5'],
  freshmarketer: ['FM', '#15803D'],
  'nelio a/b testing': ['NA', '#2563EB'],
  'a/b smartly': ['AB', '#0369A1'],

  // authentication (6)
  descope: ['Ds', '#0F766E'],
  'magic.link': ['Mg', '#6851FF'],
  supertokens: ['ST', '#C2410C'],
  frontegg: ['FE', '#4F46E5'],
  onelogin: ['OL', '#1C1F2A'],
  'ping identity': ['PI', '#B3282D'],

  // blogs (3)
  typecho: ['Tc', '#467B96'],
  'bear blog': ['Bb', '#1E293B'],
  'movable type': ['MT', '#0076BF'],

  // caching (4)
  'wp super cache': ['WS', '#21759B'],
  'wp fastest cache': ['WF', '#B45309'],
  'breeze cache': ['Bz', '#2C39BD'],
  flyingpress: ['FP', '#2563EB'],

  // cookie-compliance (14)
  didomi: ['Di', '#2962FF'],
  complianz: ['Cp', '#0369A1'],
  'cookie notice': ['CN', '#0F766E'],
  'borlabs cookie': ['BC', '#1E40AF'],
  axeptio: ['Ax', '#B45309'],
  termly: ['Tm', '#2563EB'],
  iubenda: ['Iu', '#15803D'],
  'civic cookie control': ['CC', '#1D4ED8'],
  klaro: ['Kl', '#0F766E'],
  cookiefirst: ['CF', '#0369A1'],
  'cookie information': ['CI', '#1E3A8A'],
  sourcepoint: ['SP', '#E11D48'],
  ketch: ['Kt', '#6D28D9'],
  consentmanager: ['CM', '#0369A1'],

  // customer-data-platform (10)
  'bloomreach engagement': ['Br', '#002840'],
  'treasure data': ['TD', '#2563EB'],
  lytics: ['Ly', '#0369A1'],
  blueconic: ['BC', '#0066CC'],
  zeotap: ['Zt', '#4F46E5'],
  actioniq: ['AQ', '#0F172A'],
  amperity: ['Am', '#1D4ED8'],
  meiro: ['Mr', '#7C3AED'],
  'simon data': ['SD', '#0369A1'],
  'insider cdp': ['In', '#111827'],

  // development (1)
  redoc: ['Rd', '#2E5BFF'],

  // digital-asset-management (11)
  bynder: ['By', '#0369A1'],
  'acquia dam': ['Aq', '#0678BE'],
  canto: ['Ct', '#C2410C'],
  uploadcare: ['Uc', '#A16207'],
  imagekit: ['IK', '#1A73E8'],
  sirv: ['Sv', '#0073E6'],
  filestack: ['FS', '#DC2626'],
  'scaleflex filerobot': ['SF', '#0F172A'],
  aprimo: ['Ap', '#4338CA'],
  celum: ['Cl', '#0F766E'],
  transloadit: ['Tl', '#1D4ED8'],

  // ecommerce (7)
  ecwid: ['Ec', '#0073E6'],
  snipcart: ['Sn', '#A16207'],
  saleor: ['Sa', '#28234A'],
  sylius: ['Sy', '#0F766E'],
  'zen cart': ['ZC', '#15803D'],
  oscommerce: ['oC', '#0369A1'],
  fastspring: ['FS', '#C2410C'],

  // feature-management (12)
  'split.io': ['Sp', '#E11D48'],
  statsig: ['St', '#194B7D'],
  flagsmith: ['Fs', '#6D28D9'],
  configcat: ['CC', '#C2410C'],
  unleash: ['Un', '#635BFF'],
  growthbook: ['GB', '#4F46E5'],
  vwo: ['VWO', '#6E2DFA'],
  'ab tasty': ['AT', '#2563EB'],
  kameleoon: ['Km', '#047857'],
  devcycle: ['DC', '#2563EB'],
  'harness feature flags': ['Hr', '#0369A1'],
  eppo: ['Ep', '#7C3AED'],

  // font-scripts (8)
  fontdeck: ['Fd', '#334155'],
  'fonts.com': ['Fc', '#1E293B'],
  'cloud.typography': ['CT', '#0F172A'],
  myfonts: ['MF', '#0066CC'],
  'font squirrel': ['FS', '#7C3AED'],
  fontsource: ['Fs', '#4F46E5'],
  fontisto: ['Fi', '#0369A1'],
  boxicons: ['Bx', '#4F46E5'],

  // form-builders (7)
  wufoo: ['Wf', '#DC2626'],
  'cognito forms': ['CF', '#0F766E'],
  paperform: ['Pf', '#0F766E'],
  formsite: ['Fs', '#1D4ED8'],
  '123formbuilder': ['123', '#0369A1'],
  formassembly: ['FA', '#2563EB'],
  basin: ['Bs', '#0F172A'],

  // geolocation (14)
  ipinfo: ['IP', '#1A73E8'],
  ipapi: ['ia', '#0369A1'],
  ipstack: ['is', '#1E3A8A'],
  ipgeolocation: ['IG', '#047857'],
  'abstract ip geolocation': ['Ab', '#2563EB'],
  geojs: ['GJ', '#0F766E'],
  'ip-api': ['iA', '#334155'],
  ipdata: ['id', '#4F46E5'],
  'db-ip': ['DB', '#0369A1'],
  ip2location: ['I2L', '#1D4ED8'],
  geoapify: ['Ga', '#047857'],
  geotargetly: ['GT', '#0369A1'],
  loqate: ['Lq', '#6D28D9'],
  smarty: ['Sm', '#2563EB'],

  // issue-trackers (4)
  bugzilla: ['Bz', '#DC2626'],
  mantisbt: ['Mt', '#15803D'],
  trac: ['Tr', '#B91C1C'],
  bugsnag: ['Bs', '#4949E4'],

  // javascript-libraries (4)
  'moment.js': ['Mo', '#0F766E'],
  'day.js': ['Dy', '#C2410C'],
  prism: ['Pr', '#2563EB'],
  'highlight.js': ['Hl', '#660000'],

  // live-chat (10)
  freshchat: ['FC', '#15803D'],
  olark: ['Ol', '#0369A1'],
  gorgias: ['Gg', '#1E293B'],
  smartsupp: ['Ss', '#2563EB'],
  jivochat: ['Jv', '#15803D'],
  'front chat': ['Fr', '#B91C1C'],
  userlike: ['Ul', '#047857'],
  'pure chat': ['PC', '#0369A1'],
  comm100: ['C1', '#0369A1'],
  liveperson: ['LP', '#C2410C'],

  // load-balancers (6)
  'kemp loadmaster': ['Kp', '#005A9C'],
  'a10 thunder adc': ['A10', '#1E293B'],
  'radware alteon': ['Rw', '#0072CE'],
  'barracuda load balancer': ['Br', '#0066B2'],
  'avi networks (nsx alb)': ['Av', '#2563EB'],
  metallb: ['ML', '#334155'],

  // maps (1)
  'deck.gl': ['Dk', '#0F172A'],

  // message-boards (15)
  xenforo: ['XF', '#1D4ED8'],
  mybb: ['MB', '#0369A1'],
  'simple machines forum (smf)': ['SMF', '#334155'],
  'invision community': ['IPS', '#1E3A8A'],
  flarum: ['Fl', '#C2410C'],
  'vanilla forums': ['VF', '#0369A1'],
  bbpress: ['bbP', '#15803D'],
  'discuz!': ['Dz', '#005A9C'],
  fluxbb: ['FB', '#1D4ED8'],
  misago: ['Ms', '#5B21B6'],
  tapatalk: ['Tp', '#0369A1'],
  circle: ['Ci', '#4F46E5'],
  'mighty networks': ['MN', '#1E3A8A'],
  khoros: ['Kh', '#6D28D9'],
  tribe: ['Tr', '#3730A3'],

  // marketing-automation (3)
  activecampaign: ['AC', '#356AE6'],
  'customer.io': ['Ci', '#2D6A4F'],
  drip: ['Dr', '#7C3AED'],

  // mobile-frameworks (5)
  'onsen ui': ['On', '#E11D48'],
  taro: ['Tr', '#1D4ED8'],
  'uni-app': ['Un', '#15803D'],
  'konsta ui': ['Ku', '#0369A1'],
  ratchet: ['Rt', '#475569'],

  // page-builders (11)
  wpbakery: ['WB', '#0369A1'],
  'beaver builder': ['BB', '#2563EB'],
  'bricks builder': ['Bk', '#A16207'],
  'oxygen builder': ['Ox', '#6D28D9'],
  brizy: ['Bz', '#A21CAF'],
  unbounce: ['Ub', '#2563EB'],
  instapage: ['Ip', '#0369A1'],
  leadpages: ['Lp', '#4F46E5'],
  shogun: ['Sh', '#111827'],
  gempages: ['GP', '#15803D'],
  pagefly: ['PF', '#2563EB'],

  // payment-processors (2)
  'checkout.com': ['Ck', '#0B5FFF'],
  worldpay: ['Wp', '#DC2626'],

  // performance (10)
  nitropack: ['NP', '#4F46E5'],
  autoptimize: ['Ao', '#047857'],
  'w3 total cache': ['W3', '#1E3A8A'],
  partytown: ['Pt', '#0369A1'],
  quicklink: ['QL', '#2563EB'],
  'instant.page': ['Ip', '#0F172A'],
  lazysizes: ['Lz', '#475569'],
  'speculation rules api': ['SR', '#1D4ED8'],
  speedcurve: ['SC', '#15803D'],
  raygun: ['Rg', '#0369A1'],

  // personalization (11)
  monetate: ['Mn', '#E11D48'],
  nosto: ['Ns', '#0F172A'],
  qubit: ['Qb', '#2563EB'],
  'constructor.io': ['Cs', '#4F46E5'],
  richrelevance: ['RR', '#0369A1'],
  certona: ['Ct', '#0F766E'],
  barilliance: ['Bl', '#1D4ED8'],
  mutiny: ['Mt', '#6D28D9'],
  ninetailed: ['Nt', '#4F46E5'],
  uniform: ['Uf', '#DC2626'],
  synerise: ['Sy', '#0369A1'],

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
  'debugbear rum': ['DB', '#0369A1'],
  'catchpoint rum': ['CP', '#C2410C'],
  atatus: ['At', '#15803D'],
  'boomerang.js': ['Bm', '#0369A1'],

  // search-engines (11)
  coveo: ['Cv', '#C2410C'],
  swiftype: ['Sw', '#2563EB'],
  searchspring: ['SS', '#0369A1'],
  klevu: ['Kl', '#7C3AED'],
  'yext search': ['Yx', '#0F172A'],
  cludo: ['Cl', '#2563EB'],
  searchstax: ['SX', '#0066CC'],
  addsearch: ['AS', '#047857'],
  pagefind: ['Pf', '#1E293B'],
  'lunr.js': ['Ln', '#0F766E'],
  'fuse.js': ['Fs', '#C2410C'],

  // security (6)
  'human (perimeterx)': ['HM', '#111827'],
  modsecurity: ['MS', '#B91C1C'],
  'arkose labs': ['AL', '#1E3A8A'],
  cookieyes: ['CY', '#1863DC'],
  trustarc: ['TA', '#0369A1'],
  usercentrics: ['UC', '#0045A5'],

  // static-site-generators (3)
  publii: ['Pb', '#2563EB'],
  lume: ['Lm', '#0F172A'],
  antora: ['An', '#0F766E'],

  // surveys (12)
  medallia: ['Md', '#0038A8'],
  usabilla: ['Us', '#0369A1'],
  delighted: ['Dl', '#0F172A'],
  survicate: ['Sv', '#4F46E5'],
  qualaroo: ['Qr', '#2563EB'],
  alchemer: ['Al', '#0072CE'],
  sprig: ['Sg', '#047857'],
  wootric: ['Wt', '#0369A1'],
  refiner: ['Rf', '#4F46E5'],
  asknicely: ['AN', '#15803D'],
  mopinion: ['Mp', '#0F766E'],
  opinionlab: ['OL', '#1D4ED8'],

  // tag-managers (10)
  'piwik pro tag manager': ['PP', '#1D4ED8'],
  'commanders act': ['CA', '#0F172A'],
  ensighten: ['En', '#0066CC'],
  snowplow: ['SP', '#6638B8'],
  jitsu: ['Jt', '#4F46E5'],
  freshpaint: ['FP', '#2563EB'],
  'qubit opentag': ['QO', '#1D4ED8'],
  'signal tag management': ['Sg', '#0369A1'],
  opentag: ['OT', '#334155'],
  observepoint: ['OP', '#0369A1'],

  // video-players (11)
  plyr: ['Pl', '#0369A1'],
  'hls.js': ['HLS', '#DC2626'],
  'dash.js': ['Ds', '#2563EB'],
  'jw player': ['JW', '#E11D48'],
  brightcove: ['BC', '#0369A1'],
  kaltura: ['Ka', '#0369A1'],
  'bitmovin player': ['Bm', '#0077CC'],
  'shaka player': ['Sh', '#4F46E5'],
  clappr: ['Cl', '#111827'],
  flowplayer: ['FP', '#0369A1'],
  vidyard: ['Vy', '#15803D'],

  // web-servers (3)
  tengine: ['Te', '#C2410C'],
  'phusion passenger': ['PP', '#DC2626'],
  cherokee: ['Ch', '#B91C1C'],

  // wordpress-plugins (11)
  'contact form 7': ['CF7', '#0369A1'],
  'advanced custom fields': ['ACF', '#047857'],
  'slider revolution': ['SR', '#DC2626'],
  monsterinsights: ['MI', '#2563EB'],
  wpml: ['WP', '#0F766E'],
  polylang: ['PL', '#1D4ED8'],
  smush: ['Sm', '#0369A1'],
  'the events calendar': ['EC', '#2563EB'],
  tablepress: ['TP', '#0369A1'],
  buddypress: ['BP', '#C2410C'],
  learndash: ['LD', '#1D4ED8'],

  // livestreaming (8)
  restream: ['RS', '#2563EB'],
  streamyard: ['SY', '#1D4ED8'],
  dacast: ['Dc', '#0369A1'],
  'wowza streaming cloud': ['Wz', '#C2410C'],
  castr: ['Cs', '#4338CA'],
  'ant media': ['AM', '#DC2626'],
  '100ms': ['100', '#0F172A'],
  'daily.co': ['Dl', '#047857'],

  // segmentation (14)
  iterable: ['It', '#4338CA'],
  clevertap: ['CT', '#DC2626'],
  moengage: ['ME', '#1D4ED8'],
  userpilot: ['UP', '#6D28D9'],
  pendo: ['Pn', '#BE123C'],
  blueshift: ['BS', '#1D4ED8'],
  lemnisk: ['Lm', '#0369A1'],
  onesignal: ['OS', '#DC2626'],
  appcues: ['Ac', '#4F46E5'],
  chameleon: ['Ch', '#4338CA'],
  ortto: ['Or', '#0F172A'],
  webengage: ['WE', '#047857'],
  leanplum: ['LP', '#1D4ED8'],
  airship: ['As', '#0369A1'],

  // widgets (13)
  elfsight: ['Ef', '#1D4ED8'],
  'common ninja': ['CN', '#DC2626'],
  powr: ['PW', '#2563EB'],
  sociablekit: ['SK', '#0369A1'],
  juicer: ['Jc', '#C2410C'],
  taggbox: ['TB', '#BE123C'],
  'yotpo reviews': ['Yp', '#1D4ED8'],
  addtoany: ['A2A', '#0369A1'],
  sharethis: ['ST', '#047857'],
  sumo: ['Sm', '#1D4ED8'],
  weglot: ['Wg', '#4338CA'],
  featurable: ['Ft', '#0F172A'],
  'judge.me': ['JM', '#0F766E'],

  // photo-galleries (16)
  lightbox2: ['LB', '#1E293B'],
  photoswipe: ['PS', '#0F172A'],
  fancybox: ['FB', '#2563EB'],
  lightgallery: ['LG', '#0369A1'],
  glightbox: ['GL', '#4338CA'],
  'magnific popup': ['MP', '#1E293B'],
  'justified gallery': ['JG', '#0F766E'],
  masonry: ['Ms', '#C2410C'],
  'envira gallery': ['EG', '#047857'],
  'nextgen gallery': ['NG', '#1D4ED8'],
  foogallery: ['FG', '#6D28D9'],
  modula: ['Md', '#4F46E5'],
  'unite gallery': ['UG', '#0369A1'],
  fotorama: ['Fr', '#1E293B'],
  pixieset: ['Px', '#047857'],
  zenfolio: ['Zf', '#0F172A'],

  // seo (11)
  'all in one seo': ['SEO', '#1D4ED8'],
  seopress: ['SP', '#4338CA'],
  'the seo framework': ['TSF', '#0369A1'],
  'squirrly seo': ['SQ', '#047857'],
  ahrefs: ['Ah', '#C2410C'],
  'schema app': ['SA', '#0F766E'],
  'prerender.io': ['Pr', '#4F46E5'],
  brightedge: ['BE', '#1D4ED8'],
  searchpilot: ['SP', '#0369A1'],
  conductor: ['Cd', '#1E3A8A'],
  botify: ['Bt', '#6D28D9'],

  // wordpress-themes (14)
  generatepress: ['GP', '#1E293B'],
  oceanwp: ['OW', '#0369A1'],
  kadence: ['Kd', '#1D4ED8'],
  avada: ['Av', '#047857'],
  enfold: ['Ef', '#0F766E'],
  neve: ['Nv', '#2563EB'],
  flatsome: ['Fl', '#1E293B'],
  the7: ['T7', '#4338CA'],
  salient: ['Sl', '#6D28D9'],
  bridge: ['Br', '#0F172A'],
  blocksy: ['Bk', '#1D4ED8'],
  hestia: ['Hs', '#BE123C'],
  newspaper: ['Np', '#0369A1'],
  betheme: ['Be', '#1D4ED8'],
}
