<!-- SPDX-License-Identifier: MIT -->
<template>
  <div class="min-h-screen w-full flex flex-col bg-wnx-bg text-wnx-text">
    <!-- Compact Extension Header (Extension Context Only) -->
    <header
      v-if="inExtension"
      class="wnx-ext-header sticky top-0 z-30 w-full border-b border-wnx-border bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3 flex items-center justify-between gap-2 sm:gap-3"
    >
      <div class="flex items-center gap-2 min-w-0">
        <button
          type="button"
          class="wnx-ext-control px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors shrink-0"
          @click="goBack()"
        >
          <span aria-hidden="true">&larr;</span>
          <span>{{ t('privacy.back') }}</span>
        </button>
        <img
          src="/icons/logo.svg"
          alt="Revert247 logo"
          width="28"
          height="28"
          class="w-7 h-7 shrink-0"
        />
        <span class="text-sm sm:text-base font-bold tracking-tight text-wnx-text truncate">
          Revert247
        </span>
      </div>

      <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          :aria-label="t('popup.toggleTheme')"
          :title="t('popup.toggleTheme')"
          class="wnx-ext-control px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
          @click="store.toggleTheme()"
        >
          <ReactIcon
            :name="store.theme === 'dark' ? 'LuSun' : 'LuMoon'"
            :color="store.theme === 'dark' ? '#FACC15' : '#2563EB'"
            class="w-3.5 h-3.5"
          />
          <span class="hidden sm:inline">{{ store.theme === 'dark' ? 'Light' : 'Dark' }}</span>
        </button>

        <NuxtLink
          to="/popup"
          class="wnx-ext-control px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
        >
          <ReactIcon name="LuRadar" class="w-3.5 h-3.5 text-wnx-primary" />
          <span>{{ t('nav.popup') }}</span>
        </NuxtLink>

        <NuxtLink
          to="/options"
          class="wnx-ext-control px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
        >
          <ReactIcon name="LuSlidersHorizontal" class="w-3.5 h-3.5 text-wnx-primary" />
          <span>{{ t('nav.options') }}</span>
        </NuxtLink>
      </div>
    </header>

    <AppNavbar v-else />

    <!-- Page Header Band -->
    <section class="wnx-hero-backdrop w-full border-b border-wnx-border">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-4">
        <div v-if="!inExtension" class="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            class="wnx-ext-control px-3.5 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
            @click="goBack()"
          >
            <span aria-hidden="true">&larr;</span>
            <span>{{ t('privacy.back') }}</span>
          </button>

          <button
            type="button"
            :aria-label="t('popup.toggleTheme')"
            :title="t('popup.toggleTheme')"
            class="wnx-ext-control px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
            @click="store.toggleTheme()"
          >
            <ReactIcon
              :name="store.theme === 'dark' ? 'LuSun' : 'LuMoon'"
              :color="store.theme === 'dark' ? '#FACC15' : '#2563EB'"
              class="w-3.5 h-3.5"
            />
            <span>{{ store.theme === 'dark' ? 'Light' : 'Dark' }}</span>
          </button>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div class="min-w-0 flex-1">
            <span
              class="text-xs font-bold uppercase tracking-widest text-wnx-link inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5" />
              {{ t('privacy.badge') }}
            </span>
            <h1 class="text-2xl sm:text-4xl font-bold tracking-tight mt-1.5 text-wnx-text">
              {{ t('privacy.title') }}
            </h1>
            <p class="text-xs sm:text-sm text-wnx-muted mt-1.5 max-w-2xl leading-relaxed">
              {{ t('privacy.subtitle') }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <span
              class="px-3 py-1 rounded-full text-[11px] font-bold font-mono-version bg-wnx-accent text-wnx-black"
            >
              {{ t('privacy.versionLabel', { version: extensionVersion }) }}
            </span>
            <span
              class="wnx-ext-control px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-wnx-border text-wnx-muted font-mono-version"
            >
              {{ t('privacy.lastUpdated', { date: t('privacy.lastUpdatedDate') }) }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Privacy Policy Content (8 Ordered Sections) -->
    <main class="max-w-5xl w-full mx-auto flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
      <!-- 1. Summary -->
      <section
        class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm space-y-3"
      >
        <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
          <ReactIcon name="LuShieldCheck" class="w-4 h-4 text-wnx-link shrink-0" />
          <span>{{ t('privacy.summaryTitle') }}</span>
        </h2>
        <p class="text-xs sm:text-sm text-wnx-muted leading-relaxed">
          {{ t('privacy.summaryIntro') }}
        </p>
        <ul class="space-y-2 text-xs sm:text-sm text-wnx-text">
          <li v-for="key in summaryPoints" :key="key" class="flex items-start gap-2.5">
            <span
              class="w-5 h-5 rounded-full bg-wnx-primary text-white flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <ReactIcon name="LuCheck" class="w-3 h-3" />
            </span>
            <span class="leading-relaxed">{{ t(key) }}</span>
          </li>
        </ul>
      </section>

      <!-- 2. What is read, and when -->
      <section
        class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm space-y-4"
      >
        <div>
          <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
            <ReactIcon name="LuSearchCode" class="w-4 h-4 text-wnx-link shrink-0" />
            <span>{{ t('privacy.whatReadTitle') }}</span>
          </h2>
          <p class="text-xs sm:text-sm text-wnx-muted mt-1.5 leading-relaxed">
            {{ t('privacy.whatReadIntro') }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <article
            v-for="item in whatReadItems"
            :key="item.titleKey"
            class="rounded-2xl bg-wnx-surface border border-wnx-border p-4 space-y-1.5"
          >
            <h3 class="text-xs sm:text-sm font-bold text-wnx-text flex items-center gap-2">
              <ReactIcon :name="item.icon" class="w-3.5 h-3.5 text-wnx-link shrink-0" />
              <span>{{ t(item.titleKey) }}</span>
            </h3>
            <p class="text-xs text-wnx-muted leading-relaxed">{{ t(item.descKey) }}</p>
          </article>
        </div>
      </section>

      <!-- 3. What is stored and where -->
      <section
        class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm space-y-4"
      >
        <div>
          <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
            <ReactIcon name="LuHardDrive" class="w-4 h-4 text-wnx-link shrink-0" />
            <span>{{ t('privacy.whatStoredTitle') }}</span>
          </h2>
          <p class="text-xs sm:text-sm text-wnx-muted mt-1.5 leading-relaxed">
            {{ t('privacy.whatStoredIntro') }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <article class="rounded-2xl bg-wnx-surface border border-wnx-border p-4 space-y-1.5">
            <h3 class="text-xs sm:text-sm font-bold font-mono-version text-wnx-link">
              {{ t('privacy.storageLocalTitle') }}
            </h3>
            <p class="text-xs text-wnx-muted leading-relaxed">
              {{ t('privacy.storageLocalDesc') }}
            </p>
          </article>

          <article class="rounded-2xl bg-wnx-surface border border-wnx-border p-4 space-y-1.5">
            <h3 class="text-xs sm:text-sm font-bold font-mono-version text-wnx-link">
              {{ t('privacy.storageSessionTitle') }}
            </h3>
            <p class="text-xs text-wnx-muted leading-relaxed">
              {{ t('privacy.storageSessionDesc') }}
            </p>
          </article>
        </div>
      </section>

      <!-- 4. Network behavior -->
      <section
        class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm space-y-3"
      >
        <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
          <ReactIcon name="LuNetwork" class="w-4 h-4 text-wnx-link shrink-0" />
          <span>{{ t('privacy.networkTitle') }}</span>
        </h2>
        <p class="text-xs sm:text-sm text-wnx-text leading-relaxed font-semibold">
          {{ t('privacy.networkDefault') }}
        </p>
        <div class="rounded-2xl bg-wnx-surface border border-wnx-border p-4 space-y-1.5">
          <h3 class="text-xs sm:text-sm font-bold text-wnx-text">
            {{ t('privacy.networkProbesTitle') }}
          </h3>
          <p class="text-xs text-wnx-muted leading-relaxed">
            {{ t('privacy.networkProbesDesc') }}
          </p>
        </div>
      </section>

      <!-- 5. Permissions table -->
      <section
        class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm space-y-4"
      >
        <div>
          <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
            <ReactIcon name="LuKeyRound" class="w-4 h-4 text-wnx-link shrink-0" />
            <span>{{ t('privacy.permissionsTitle') }}</span>
          </h2>
          <p class="text-xs sm:text-sm text-wnx-muted mt-1.5 leading-relaxed">
            {{ t('privacy.permissionsIntro') }}
          </p>
        </div>

        <div class="overflow-x-auto rounded-2xl border border-wnx-border">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-wnx-surface border-b border-wnx-border text-wnx-text">
                <th scope="col" class="py-2.5 px-3.5 font-bold whitespace-nowrap">
                  {{ t('privacy.permColName') }}
                </th>
                <th scope="col" class="py-2.5 px-3.5 font-bold">
                  {{ t('privacy.permColPurpose') }}
                </th>
                <th scope="col" class="py-2.5 px-3.5 font-bold">
                  {{ t('privacy.permColScope') }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-wnx-border">
              <tr v-for="perm in permissionRows" :key="perm.nameKey">
                <td class="py-2.5 px-3.5 font-mono-version font-bold text-wnx-link align-top">
                  {{ t(perm.nameKey) }}
                </td>
                <td class="py-2.5 px-3.5 text-wnx-text leading-relaxed align-top">
                  {{ t(perm.purposeKey) }}
                </td>
                <td class="py-2.5 px-3.5 text-wnx-muted leading-relaxed align-top">
                  {{ t(perm.scopeKey) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 6. Your controls -->
      <section
        class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm space-y-4"
      >
        <div>
          <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
            <ReactIcon name="LuSlidersHorizontal" class="w-4 h-4 text-wnx-link shrink-0" />
            <span>{{ t('privacy.controlsTitle') }}</span>
          </h2>
          <p class="text-xs sm:text-sm text-wnx-muted mt-1.5 leading-relaxed">
            {{ t('privacy.controlsIntro') }}
          </p>
        </div>

        <ul class="space-y-2 text-xs sm:text-sm text-wnx-text">
          <li v-for="key in controlPoints" :key="key" class="flex items-start gap-2.5">
            <span
              class="w-5 h-5 rounded-full bg-wnx-surface border border-wnx-border text-wnx-link flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <ReactIcon name="LuCheck" class="w-3 h-3" />
            </span>
            <span class="leading-relaxed">{{ t(key) }}</span>
          </li>
        </ul>

        <div class="pt-1">
          <NuxtLink
            to="/options"
            class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors inline-flex items-center gap-1.5"
          >
            <ReactIcon name="LuSlidersHorizontal" class="w-3.5 h-3.5" />
            <span>{{ t('privacy.openSettingsBtn') }}</span>
          </NuxtLink>
        </div>
      </section>

      <!-- 7. Verify it yourself & 8. Contact / reporting -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <section
          class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm flex flex-col justify-between gap-4"
        >
          <div class="space-y-2">
            <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
              <ReactIcon name="LuFileCode" class="w-4 h-4 text-wnx-link shrink-0" />
              <span>{{ t('privacy.verifyTitle') }}</span>
            </h2>
            <p class="text-xs sm:text-sm text-wnx-muted leading-relaxed">
              {{ t('privacy.verifyIntro') }}
            </p>
          </div>

          <ul class="space-y-2 text-xs font-bold">
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247"
                target="_blank"
                rel="noopener noreferrer"
                class="wnx-ext-control w-full px-3.5 py-2.5 rounded-2xl bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-link inline-flex items-center justify-between gap-2 transition-colors"
              >
                <span class="inline-flex items-center gap-2 min-w-0">
                  <ReactIcon name="SiGithub" class="w-3.5 h-3.5 shrink-0" />
                  <span class="truncate">{{ t('privacy.verifyRepo') }}</span>
                </span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247/blob/main/scripts/check-privacy.mjs"
                target="_blank"
                rel="noopener noreferrer"
                class="wnx-ext-control w-full px-3.5 py-2.5 rounded-2xl bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-link inline-flex items-center justify-between gap-2 transition-colors"
              >
                <span class="inline-flex items-center gap-2 min-w-0">
                  <ReactIcon name="LuCode" class="w-3.5 h-3.5 shrink-0" />
                  <span class="truncate">{{ t('privacy.verifyScript') }}</span>
                </span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247/blob/main/PRIVACY.md"
                target="_blank"
                rel="noopener noreferrer"
                class="wnx-ext-control w-full px-3.5 py-2.5 rounded-2xl bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-link inline-flex items-center justify-between gap-2 transition-colors"
              >
                <span class="inline-flex items-center gap-2 min-w-0">
                  <ReactIcon name="LuBookOpen" class="w-3.5 h-3.5 shrink-0" />
                  <span class="truncate">{{ t('privacy.verifyPolicy') }}</span>
                </span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
          </ul>
        </section>

        <section
          class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-6 shadow-wnx-sm flex flex-col justify-between gap-4"
        >
          <div class="space-y-2">
            <h2 class="text-base sm:text-lg font-bold flex items-center gap-2 text-wnx-text">
              <ReactIcon name="LuShieldAlert" class="w-4 h-4 text-wnx-link shrink-0" />
              <span>{{ t('privacy.contactTitle') }}</span>
            </h2>
            <p class="text-xs sm:text-sm text-wnx-muted leading-relaxed">
              {{ t('privacy.contactIntro') }}
            </p>
          </div>

          <ul class="space-y-2 text-xs font-bold">
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247/blob/main/SECURITY.md"
                target="_blank"
                rel="noopener noreferrer"
                class="wnx-ext-control w-full px-3.5 py-2.5 rounded-2xl bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-link inline-flex items-center justify-between gap-2 transition-colors"
              >
                <span class="inline-flex items-center gap-2 min-w-0">
                  <ReactIcon name="LuLock" class="w-3.5 h-3.5 shrink-0" />
                  <span class="truncate">{{ t('privacy.contactSecurity') }}</span>
                </span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247/issues"
                target="_blank"
                rel="noopener noreferrer"
                class="wnx-ext-control w-full px-3.5 py-2.5 rounded-2xl bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-link inline-flex items-center justify-between gap-2 transition-colors"
              >
                <span class="inline-flex items-center gap-2 min-w-0">
                  <ReactIcon name="LuBug" class="w-3.5 h-3.5 shrink-0" />
                  <span class="truncate">{{ t('privacy.contactIssues') }}</span>
                </span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
          </ul>
        </section>
      </div>
    </main>

    <AppFooter v-if="!inExtension" />
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '~/composables/useI18n'
import pkg from '~/package.json'
import { isBrowserExtensionContext } from '~/src/utils/env'
import type { ReactIconName } from '~/src/utils/reactIconsData'
import { useExtensionStore } from '~/stores/extension'

const store = useExtensionStore()
const router = useRouter()
const { t } = useI18n()
const inExtension = isBrowserExtensionContext()
const extensionVersion = pkg.version

useHead({ title: t('privacy.pageTitle') })

const summaryPoints = [
  'privacy.summaryPoint1',
  'privacy.summaryPoint2',
  'privacy.summaryPoint3',
] as const

const whatReadItems: Array<{ icon: ReactIconName; titleKey: string; descKey: string }> = [
  {
    icon: 'LuCode',
    titleKey: 'privacy.whatReadItem1Title',
    descKey: 'privacy.whatReadItem1Desc',
  },
  {
    icon: 'LuServer',
    titleKey: 'privacy.whatReadItem2Title',
    descKey: 'privacy.whatReadItem2Desc',
  },
  {
    icon: 'LuCookie',
    titleKey: 'privacy.whatReadItem3Title',
    descKey: 'privacy.whatReadItem3Desc',
  },
  {
    icon: 'LuPalette',
    titleKey: 'privacy.whatReadItem4Title',
    descKey: 'privacy.whatReadItem4Desc',
  },
]

const permissionRows = [
  {
    nameKey: 'privacy.permActiveTabName',
    purposeKey: 'privacy.permActiveTabPurpose',
    scopeKey: 'privacy.permActiveTabScope',
  },
  {
    nameKey: 'privacy.permScriptingName',
    purposeKey: 'privacy.permScriptingPurpose',
    scopeKey: 'privacy.permScriptingScope',
  },
  {
    nameKey: 'privacy.permStorageName',
    purposeKey: 'privacy.permStoragePurpose',
    scopeKey: 'privacy.permStorageScope',
  },
  {
    nameKey: 'privacy.permWebRequestName',
    purposeKey: 'privacy.permWebRequestPurpose',
    scopeKey: 'privacy.permWebRequestScope',
  },
  {
    nameKey: 'privacy.permHostName',
    purposeKey: 'privacy.permHostPurpose',
    scopeKey: 'privacy.permHostScope',
  },
] as const

const controlPoints = [
  'privacy.control1',
  'privacy.control2',
  'privacy.control3',
  'privacy.control4',
  'privacy.control5',
  'privacy.control6',
] as const

function goBack() {
  if (typeof window !== 'undefined' && window.history.length > 1) {
    router.back()
    return
  }
  void router.push(inExtension ? '/popup' : '/')
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }
})
</script>
