<!-- SPDX-License-Identifier: MIT -->
<template>
  <div class="min-h-screen w-full flex flex-col bg-wnx-bg text-wnx-text">
    <header
      v-if="inExtension"
      class="wnx-ext-header sticky top-0 z-30 w-full border-b border-wnx-border bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3 flex items-center justify-between gap-3"
    >
      <div class="flex items-center gap-2.5">
        <img src="/icons/logo.svg" alt="Revert247 logo" width="30" height="30" class="w-7 h-7" />
        <span class="text-base font-bold tracking-tight text-wnx-text">Revert247</span>
      </div>
      <div class="flex items-center gap-2">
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
        <NuxtLink
          to="/privacy"
          class="wnx-ext-control px-3.5 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
        >
          <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5 text-wnx-primary" />
          <span>{{ t('nav.privacy') }}</span>
        </NuxtLink>
        <NuxtLink
          to="/popup"
          class="wnx-ext-control px-3.5 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
        >
          <ReactIcon name="LuRadar" class="w-3.5 h-3.5 text-wnx-primary" />
          <span>{{ t('nav.popup') }}</span>
        </NuxtLink>
      </div>
    </header>
    <AppNavbar v-else />

    <!-- Page Header Band -->
    <section class="wnx-hero-backdrop w-full border-b border-wnx-border">
      <div
        class="w-full px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-wrap items-center justify-between gap-4"
      >
        <div>
          <span
            class="text-xs font-bold uppercase tracking-widest text-wnx-primary inline-flex items-center gap-1.5"
          >
            <ReactIcon name="LuSlidersHorizontal" class="w-3.5 h-3.5" />
            Extension Configuration
          </span>
          <h1 class="text-3xl sm:text-4xl font-bold tracking-tight mt-1.5">
            {{ t('options.title') }}
          </h1>
          <p class="text-sm text-wnx-muted mt-1">{{ t('options.subtitle') }}</p>
        </div>

        <span
          v-if="statusBanner"
          aria-live="polite"
          class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-accent text-wnx-black shadow-wnx-sm inline-flex items-center gap-1.5"
        >
          <ReactIcon name="LuCheck" class="w-3.5 h-3.5" />
          {{ statusBanner }}
        </span>
      </div>
    </section>

    <!-- Boxed Settings Grid -->
    <main class="w-full flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-6">
      <!-- Enabled Categories (Full Width) -->
      <section
        data-reveal
        class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm"
      >
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 class="text-lg font-bold">{{ t('options.categoriesTitle') }}</h2>
            <p class="text-xs text-wnx-muted mt-0.5">{{ t('options.categoriesDesc') }}</p>
          </div>
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors"
            @click="enableAllCategories()"
          >
            {{ t('options.enableAll') }}
          </button>
        </div>

        <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
          <label
            v-for="catId in orderedCategories"
            :key="catId"
            class="flex items-center gap-2.5 rounded-2xl bg-wnx-surface border border-wnx-border px-3.5 py-2.5 text-xs font-semibold cursor-pointer hover:border-wnx-primary transition-colors"
          >
            <input
              type="checkbox"
              :checked="store.settings.enabledCategories.includes(catId)"
              class="accent-[#2563EB]"
              @change="toggleCategoryEnabled(catId)"
            />
            <ReactIcon
              :name="getCategoryReactIconSpec(catId).icon"
              :color="getCategoryReactIconSpec(catId).color"
              class="w-4 h-4 shrink-0"
            />
            <span>{{ t(`categories.${catId}`) }}</span>
          </label>
        </div>
      </section>

      <!-- Two-Column Full-Width Lower Settings Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div class="min-w-0 flex flex-col gap-6">
          <!-- Per-Site Ignore List -->
          <section
            data-reveal
            class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm"
          >
            <h2 class="text-lg font-bold">{{ t('options.ignoreListTitle') }}</h2>
            <p class="text-xs text-wnx-muted mt-1 mb-4">{{ t('options.ignoreListDesc') }}</p>

            <form
              class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-4"
              @submit.prevent="addIgnoredHost()"
            >
              <label for="wnx-ignore-host" class="sr-only">
                {{ t('options.ignorePlaceholder') }}
              </label>
              <input
                id="wnx-ignore-host"
                v-model="newHost"
                type="text"
                :placeholder="t('options.ignorePlaceholder')"
                class="flex-1 px-4 py-2.5 rounded-full text-xs font-semibold bg-wnx-surface border border-wnx-border text-wnx-text placeholder:text-wnx-muted"
              />
              <button
                type="submit"
                class="px-5 py-2.5 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors"
              >
                {{ t('options.addHost') }}
              </button>
            </form>

            <ul v-if="store.settings.ignoredHosts.length > 0" class="flex flex-wrap gap-2">
              <li
                v-for="host in store.settings.ignoredHosts"
                :key="host"
                class="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs bg-wnx-surface border border-wnx-border font-mono-version"
              >
                <span>{{ host }}</span>
                <button
                  type="button"
                  class="text-wnx-primary hover:underline text-[11px] font-sans font-bold"
                  @click="removeIgnoredHost(host)"
                >
                  {{ t('options.remove') }}
                </button>
              </li>
            </ul>
          </section>

          <!-- Privacy, Deep Probes & Optional Host Permissions -->
          <section
            data-reveal
            class="wnx-ext-card rounded-3xl bg-white border border-wnx-border p-6 sm:p-7 shadow-wnx-sm space-y-4"
          >
            <h2 class="text-lg font-bold">{{ t('options.probesTitle') }}</h2>

            <label class="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                :checked="store.settings.enableDeepProbes"
                class="mt-1 accent-[#2563EB]"
                @change="toggleDeepProbes()"
              />
              <span>
                <span class="block text-xs font-bold">{{ t('options.deepProbes') }}</span>
                <span class="block text-xs text-wnx-muted mt-0.5">
                  {{ t('options.deepProbesDesc') }}
                </span>
              </span>
            </label>

            <label class="flex items-start gap-3 cursor-pointer pt-4 border-t border-wnx-border">
              <input
                type="checkbox"
                :checked="store.settings.autoRescanSpa"
                class="mt-1 accent-[#2563EB]"
                @change="toggleAutoRescan()"
              />
              <span>
                <span class="block text-xs font-bold">{{ t('options.autoRescan') }}</span>
                <span class="block text-xs text-wnx-muted mt-0.5">
                  {{ t('options.autoRescanDesc') }}
                </span>
              </span>
            </label>

            <div
              class="pt-4 border-t border-wnx-border flex flex-wrap items-center justify-between gap-3"
            >
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <p class="text-xs font-bold">{{ t('options.hostPermTitle') }}</p>
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                    :class="
                      store.hasHostPermission
                        ? 'bg-wnx-accent text-wnx-black'
                        : 'bg-wnx-surface border border-wnx-border text-wnx-muted'
                    "
                  >
                    {{
                      store.hasHostPermission
                        ? t('options.permGranted')
                        : t('options.permNotGranted')
                    }}
                  </span>
                </div>
                <p class="text-xs text-wnx-muted mt-0.5">{{ t('options.hostPermDesc') }}</p>
              </div>

              <button
                v-if="!store.hasHostPermission"
                type="button"
                class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm shrink-0 transition-colors"
                @click="store.requestHostPermission()"
              >
                {{ t('options.grantPerm') }}
              </button>
              <button
                v-else
                type="button"
                class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary shrink-0 transition-colors"
                @click="store.revokeHostPermission()"
              >
                {{ t('options.revokePerm') }}
              </button>
            </div>

            <div
              class="pt-4 border-t border-wnx-border flex flex-wrap items-center justify-between gap-2"
            >
              <NuxtLink
                to="/privacy"
                class="text-xs font-bold text-wnx-link hover:underline inline-flex items-center gap-1.5"
              >
                <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5" />
                <span>{{ t('privacy.readFullPolicy') }}</span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5" />
              </NuxtLink>
            </div>
          </section>
        </div>

        <!-- Custom Fingerprints -->
        <section
          data-reveal
          data-reveal-delay="1"
          class="wnx-ext-card min-w-0 rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h2 class="text-lg font-bold">{{ t('options.customTitle') }}</h2>
              <p class="text-xs text-wnx-muted mt-0.5">{{ t('options.customDesc') }}</p>
            </div>
            <input
              type="file"
              accept=".json,application/json"
              :aria-label="t('options.uploadCustomLabel')"
              class="text-xs text-wnx-muted max-w-full"
              @change="onCustomFileSelected($event)"
            />
          </div>

          <textarea
            v-model="customJsonText"
            rows="9"
            :placeholder="t('options.customPlaceholder')"
            :aria-label="t('options.customJsonLabel')"
            class="w-full p-3.5 rounded-2xl text-xs font-mono-version bg-wnx-surface border border-wnx-border text-wnx-text placeholder:text-wnx-muted mb-3"
          />

          <p v-if="customError" class="text-xs text-rose-600 mb-3 font-bold">
            {{ customError }}
          </p>

          <div class="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              class="px-5 py-2.5 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors"
              @click="importCustomJson()"
            >
              {{ t('options.importBtn') }}
            </button>
            <button
              v-if="store.settings.customFingerprints.length > 0"
              type="button"
              class="px-4 py-2.5 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary transition-colors"
              @click="clearCustomFingerprints()"
            >
              {{ t('options.clearCustomBtn', { count: store.settings.customFingerprints.length }) }}
            </button>
          </div>
        </section>
      </div>
    </main>

    <AppFooter v-if="!inExtension" />
  </div>
</template>

<script setup lang="ts">
import { FINGERPRINT_CATEGORIES, type CategoryId } from '@revert247/fingerprints'
import { computed, ref } from 'vue'
import { useI18n } from '~/composables/useI18n'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { sortCategoriesForDisplay } from '~/src/utils/categories'
import { MAX_CUSTOM_JSON_CHARS, parseCustomFingerprintsJson } from '~/src/utils/customFingerprints'
import { isBrowserExtensionContext } from '~/src/utils/env'
import { getCategoryReactIconSpec } from '~/src/utils/icons'
import { normalizeIgnoredHost } from '~/src/utils/signals'
import { useExtensionStore } from '~/stores/extension'

const store = useExtensionStore()
const { t } = useI18n()
const inExtension = isBrowserExtensionContext()
if (!inExtension) {
  useScrollReveal()
}

const orderedCategories = computed(() =>
  sortCategoriesForDisplay(
    FINGERPRINT_CATEGORIES,
    (id) => id,
    (id) => t(`categories.${id}`),
  ),
)

const newHost = ref('')
const customJsonText = ref('')
const customError = ref('')
const statusBanner = ref('')

function showSaved(msg = t('options.saved')) {
  statusBanner.value = msg
  window.setTimeout(() => {
    if (statusBanner.value === msg) statusBanner.value = ''
  }, 1800)
}

async function toggleCategoryEnabled(catId: CategoryId) {
  const current = new Set(store.settings.enabledCategories)
  if (current.has(catId)) {
    if (current.size <= 1) return
    current.delete(catId)
  } else {
    current.add(catId)
  }
  await store.updateSettings({ enabledCategories: [...current] })
  showSaved()
}

async function enableAllCategories() {
  await store.updateSettings({ enabledCategories: [...FINGERPRINT_CATEGORIES] })
  showSaved()
}

async function addIgnoredHost() {
  const cleaned = normalizeIgnoredHost(newHost.value)
  if (!cleaned) return
  if (!store.settings.ignoredHosts.includes(cleaned)) {
    await store.updateSettings({
      ignoredHosts: [...store.settings.ignoredHosts, cleaned],
    })
    showSaved()
  }
  newHost.value = ''
}

async function removeIgnoredHost(host: string) {
  await store.updateSettings({
    ignoredHosts: store.settings.ignoredHosts.filter((h) => h !== host),
  })
  showSaved()
}

async function toggleDeepProbes() {
  await store.updateSettings({ enableDeepProbes: !store.settings.enableDeepProbes })
  showSaved()
}

async function toggleAutoRescan() {
  await store.updateSettings({ autoRescanSpa: !store.settings.autoRescanSpa })
  showSaved()
}

async function onCustomFileSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  if (file.size > MAX_CUSTOM_JSON_CHARS) {
    customError.value = `File is larger than ${MAX_CUSTOM_JSON_CHARS / 1000} KB`
    input.value = ''
    return
  }
  customError.value = ''
  customJsonText.value = await file.text()
}

async function importCustomJson() {
  customError.value = ''
  try {
    const imported = parseCustomFingerprintsJson(customJsonText.value)
    const byName = new Map(
      store.settings.customFingerprints.map((item) => [item.name.toLowerCase(), item]),
    )
    for (const item of imported) {
      byName.set(item.name.toLowerCase(), item)
    }
    await store.updateSettings({ customFingerprints: [...byName.values()] })
    customJsonText.value = ''
    showSaved(t('options.importedCount', { count: imported.length }))
  } catch (err) {
    customError.value = err instanceof Error ? err.message : 'Invalid JSON'
  }
}

async function clearCustomFingerprints() {
  await store.updateSettings({ customFingerprints: [] })
  showSaved()
}
</script>
