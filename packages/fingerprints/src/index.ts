// SPDX-License-Identifier: MIT
import abTesting from '../data/ab-testing.json'
import advertising from '../data/advertising.json'
import analytics from '../data/analytics.json'
import authentication from '../data/authentication.json'
import blogs from '../data/blogs.json'
import caching from '../data/caching.json'
import cdn from '../data/cdn.json'
import cms from '../data/cms.json'
import cookieCompliance from '../data/cookie-compliance.json'
import customerDataPlatform from '../data/customer-data-platform.json'
import databases from '../data/databases.json'
import development from '../data/development.json'
import digitalAssetManagement from '../data/digital-asset-management.json'
import ecommerce from '../data/ecommerce.json'
import featureManagement from '../data/feature-management.json'
import fontScripts from '../data/font-scripts.json'
import formBuilders from '../data/form-builders.json'
import geolocation from '../data/geolocation.json'
import hosting from '../data/hosting.json'
import iaas from '../data/iaas.json'
import issueTrackers from '../data/issue-trackers.json'
import javascriptFrameworks from '../data/javascript-frameworks.json'
import javascriptLibraries from '../data/javascript-libraries.json'
import liveChat from '../data/live-chat.json'
import livestreaming from '../data/livestreaming.json'
import loadBalancers from '../data/load-balancers.json'
import maps from '../data/maps.json'
import marketingAutomation from '../data/marketing-automation.json'
import messageBoards from '../data/message-boards.json'
import miscellaneous from '../data/miscellaneous.json'
import mobileFrameworks from '../data/mobile-frameworks.json'
import operatingSystems from '../data/operating-systems.json'
import paas from '../data/paas.json'
import pageBuilders from '../data/page-builders.json'
import paymentProcessors from '../data/payment-processors.json'
import performance from '../data/performance.json'
import personalization from '../data/personalization.json'
import photoGalleries from '../data/photo-galleries.json'
import primaryColors from '../data/primary-colors.json'
import primaryFonts from '../data/primary-fonts.json'
import programmingLanguages from '../data/programming-languages.json'
import reverseProxies from '../data/reverse-proxies.json'
import rum from '../data/rum.json'
import searchEngines from '../data/search-engines.json'
import security from '../data/security.json'
import segmentation from '../data/segmentation.json'
import seo from '../data/seo.json'
import staticSiteGenerators from '../data/static-site-generators.json'
import surveys from '../data/surveys.json'
import tagManagers from '../data/tag-managers.json'
import techStack from '../data/tech-stack.json'
import uiFrameworks from '../data/ui-frameworks.json'
import videoPlayers from '../data/video-players.json'
import webFrameworks from '../data/web-frameworks.json'
import webServers from '../data/web-servers.json'
import widgets from '../data/widgets.json'
import wordpressPlugins from '../data/wordpress-plugins.json'
import wordpressThemes from '../data/wordpress-themes.json'
import type { CategoryFingerprintFile, TechnologyFingerprint } from './types.js'

export * from './types.js'

export const CATEGORY_FINGERPRINT_FILES: CategoryFingerprintFile[] = [
  techStack as unknown as CategoryFingerprintFile,
  primaryFonts as unknown as CategoryFingerprintFile,
  primaryColors as unknown as CategoryFingerprintFile,
  uiFrameworks as unknown as CategoryFingerprintFile,
  analytics as unknown as CategoryFingerprintFile,
  cms as unknown as CategoryFingerprintFile,
  ecommerce as unknown as CategoryFingerprintFile,
  webServers as unknown as CategoryFingerprintFile,
  blogs as unknown as CategoryFingerprintFile,
  pageBuilders as unknown as CategoryFingerprintFile,
  fontScripts as unknown as CategoryFingerprintFile,
  performance as unknown as CategoryFingerprintFile,
  wordpressPlugins as unknown as CategoryFingerprintFile,
  tagManagers as unknown as CategoryFingerprintFile,
  databases as unknown as CategoryFingerprintFile,
  paas as unknown as CategoryFingerprintFile,
  hosting as unknown as CategoryFingerprintFile,
  security as unknown as CategoryFingerprintFile,
  cookieCompliance as unknown as CategoryFingerprintFile,
  cdn as unknown as CategoryFingerprintFile,
  reverseProxies as unknown as CategoryFingerprintFile,
  marketingAutomation as unknown as CategoryFingerprintFile,
  liveChat as unknown as CategoryFingerprintFile,
  advertising as unknown as CategoryFingerprintFile,
  javascriptFrameworks as unknown as CategoryFingerprintFile,
  javascriptLibraries as unknown as CategoryFingerprintFile,
  programmingLanguages as unknown as CategoryFingerprintFile,
  paymentProcessors as unknown as CategoryFingerprintFile,
  rum as unknown as CategoryFingerprintFile,
  customerDataPlatform as unknown as CategoryFingerprintFile,
  operatingSystems as unknown as CategoryFingerprintFile,
  featureManagement as unknown as CategoryFingerprintFile,
  staticSiteGenerators as unknown as CategoryFingerprintFile,
  issueTrackers as unknown as CategoryFingerprintFile,
  authentication as unknown as CategoryFingerprintFile,
  videoPlayers as unknown as CategoryFingerprintFile,
  searchEngines as unknown as CategoryFingerprintFile,
  webFrameworks as unknown as CategoryFingerprintFile,
  caching as unknown as CategoryFingerprintFile,
  development as unknown as CategoryFingerprintFile,
  personalization as unknown as CategoryFingerprintFile,
  abTesting as unknown as CategoryFingerprintFile,
  mobileFrameworks as unknown as CategoryFingerprintFile,
  digitalAssetManagement as unknown as CategoryFingerprintFile,
  surveys as unknown as CategoryFingerprintFile,
  loadBalancers as unknown as CategoryFingerprintFile,
  formBuilders as unknown as CategoryFingerprintFile,
  iaas as unknown as CategoryFingerprintFile,
  geolocation as unknown as CategoryFingerprintFile,
  maps as unknown as CategoryFingerprintFile,
  messageBoards as unknown as CategoryFingerprintFile,
  livestreaming as unknown as CategoryFingerprintFile,
  segmentation as unknown as CategoryFingerprintFile,
  widgets as unknown as CategoryFingerprintFile,
  photoGalleries as unknown as CategoryFingerprintFile,
  seo as unknown as CategoryFingerprintFile,
  wordpressThemes as unknown as CategoryFingerprintFile,
  miscellaneous as unknown as CategoryFingerprintFile,
]

/**
 * Returns a flattened list of all bundled technology fingerprints.
 * Optionally merges custom user fingerprints (overriding by case-insensitive name).
 */
export function getFingerprints(custom: TechnologyFingerprint[] = []): TechnologyFingerprint[] {
  const byName = new Map<string, TechnologyFingerprint>()

  for (const file of CATEGORY_FINGERPRINT_FILES) {
    for (const tech of file.technologies) {
      byName.set(tech.name.trim().toLowerCase(), tech)
    }
  }

  for (const tech of custom) {
    byName.set(tech.name.trim().toLowerCase(), tech)
  }

  return [...byName.values()]
}
