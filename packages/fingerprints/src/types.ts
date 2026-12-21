// SPDX-License-Identifier: MIT

export const FINGERPRINT_CATEGORIES = [
  'tech-stack',
  'primary-fonts',
  'primary-colors',
  'ui-frameworks',
  'analytics',
  'cms',
  'ecommerce',
  'web-servers',
  'blogs',
  'page-builders',
  'font-scripts',
  'performance',
  'wordpress-plugins',
  'tag-managers',
  'databases',
  'paas',
  'hosting',
  'security',
  'cookie-compliance',
  'cdn',
  'reverse-proxies',
  'marketing-automation',
  'live-chat',
  'advertising',
  'javascript-frameworks',
  'javascript-libraries',
  'programming-languages',
  'payment-processors',
  'rum',
  'customer-data-platform',
  'operating-systems',
  'feature-management',
  'static-site-generators',
  'issue-trackers',
  'authentication',
  'video-players',
  'search-engines',
  'web-frameworks',
  'caching',
  'development',
  'personalization',
  'ab-testing',
  'mobile-frameworks',
  'digital-asset-management',
  'surveys',
  'load-balancers',
  'form-builders',
  'iaas',
  'geolocation',
  'maps',
  'message-boards',
  'livestreaming',
  'segmentation',
  'widgets',
  'photo-galleries',
  'seo',
  'wordpress-themes',
  'miscellaneous',
] as const

export type CategoryId = (typeof FINGERPRINT_CATEGORIES)[number]

export type PatternOrArray = string | string[]
export type PatternMap = Record<string, PatternOrArray>

export interface DomRule {
  exists?: string
  text?: string
  attributes?: Record<string, string>
  properties?: Record<string, string>
}

export interface TechnologyFingerprint {
  name: string
  categories: CategoryId[]
  website: string
  icon: string
  description?: string
  headers?: PatternMap
  cookies?: PatternMap
  meta?: PatternMap
  scripts?: PatternOrArray
  html?: PatternOrArray
  dom?: PatternOrArray | Record<string, DomRule>
  js?: Record<string, string>
  css?: PatternOrArray
  url?: PatternOrArray
  implies?: PatternOrArray
  excludes?: PatternOrArray
}

export interface CategoryFingerprintFile {
  version: string
  category: CategoryId
  technologies: TechnologyFingerprint[]
}
