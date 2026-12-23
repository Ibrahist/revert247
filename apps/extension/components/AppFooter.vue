<!-- SPDX-License-Identifier: MIT -->
<template>
  <footer
    class="w-full mt-auto border-t-4"
    :class="
      isLanding
        ? 'r247-surface-blue bg-[#0B2E83] border-[#FACC15] text-white'
        : 'bg-wnx-surface border-wnx-border text-wnx-text'
    "
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
        <!-- Brand Column -->
        <div class="lg:col-span-4 min-w-0 flex flex-col gap-4">
          <NuxtLink to="/" class="min-h-[44px] inline-flex items-center gap-3 group w-fit">
            <img
              src="/icons/logo.svg"
              alt="Revert247 logo"
              width="36"
              height="36"
              class="w-9 h-9 rounded-xl"
            />
            <div>
              <span
                class="block text-lg font-bold tracking-tight transition-colors"
                :class="
                  isLanding
                    ? 'text-white group-hover:text-[#FACC15]'
                    : 'text-[#0B2E83] group-hover:text-[#1447C9]'
                "
              >
                Revert247
              </span>
              <span
                class="block text-[11px] font-mono-version"
                :class="isLanding ? 'text-white/75' : 'text-wnx-muted'"
              >
                Local-First Web Technology Profiler
              </span>
            </div>
          </NuxtLink>

          <p
            class="text-sm leading-relaxed max-w-sm"
            :class="isLanding ? 'text-white/80' : 'text-wnx-muted'"
          >
            Free &amp; open-source Manifest V3 extension for Chrome, Brave, Edge, and Firefox.
            Reveal tech stacks, active fonts, and CIELAB color palettes with zero telemetry.
          </p>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <a
              href="https://github.com/Ibrahist"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-[40px] px-3.5 py-2 sm:px-4 rounded-full text-xs font-bold border-2 transition-colors inline-flex items-center gap-2"
              :class="
                isLanding
                  ? 'bg-[#1447C9] border-white/25 hover:bg-white hover:text-[#0B2E83] text-white'
                  : 'bg-wnx-bg border-wnx-border hover:border-[#1447C9] text-wnx-text'
              "
            >
              <ReactIcon name="SiGithub" class="w-4 h-4" />
              <span>Built by @Ibrahist</span>
            </a>

            <a
              href="https://github.com/Ibrahist"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-[40px] px-3.5 py-2 sm:px-4 rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5 bg-[#FACC15] hover:bg-white text-[#0B2E83]"
            >
              <ReactIcon name="LuHeart" class="w-3.5 h-3.5" />
              <span>Support / Donate</span>
            </a>
          </div>
        </div>

        <!-- Product & Resources -->
        <div class="lg:col-span-2 min-w-0">
          <h2
            class="text-xs font-bold uppercase tracking-widest mb-2.5"
            :class="isLanding ? 'text-[#FACC15]' : 'text-[#0B2E83]'"
          >
            Explore
          </h2>
          <ul class="text-sm font-semibold" :class="isLanding ? 'text-white/85' : 'text-wnx-muted'">
            <li>
              <NuxtLink
                to="/"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                Overview
              </NuxtLink>
            </li>
            <li>
              <button
                type="button"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
                @click="goToSection('categories')"
              >
                Fingerprints
              </button>
            </li>
            <li>
              <button
                type="button"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
                @click="goToSection('install')"
              >
                Install
              </button>
            </li>
            <li>
              <NuxtLink
                to="/popup"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                Live Popup Scanner
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/options"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                Extension Settings
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/privacy"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                {{ t('nav.privacy') }}
              </NuxtLink>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247"
                target="_blank"
                rel="noopener noreferrer"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                GitHub Source
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247/releases"
                target="_blank"
                rel="noopener noreferrer"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                Download Releases
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247/issues"
                target="_blank"
                rel="noopener noreferrer"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                Report an Issue
              </a>
            </li>
          </ul>
        </div>

        <!-- Get the Extension (Driven from STORE_LISTINGS) -->
        <div class="lg:col-span-3 min-w-0">
          <h2
            class="text-xs font-bold uppercase tracking-widest mb-2.5"
            :class="isLanding ? 'text-[#FACC15]' : 'text-[#0B2E83]'"
          >
            Get the extension
          </h2>
          <ul class="text-sm font-semibold" :class="isLanding ? 'text-white/85' : 'text-wnx-muted'">
            <li v-for="listing in STORE_LISTINGS" :key="listing.id">
              <a
                v-if="listing.status === 'available' && listing.url"
                :href="listing.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="
                  listing.id === 'brave'
                    ? 'Add Revert247 to Brave from the Chrome Web Store'
                    : 'Add Revert247 to Chrome from the Chrome Web Store'
                "
                class="min-h-[40px] py-1.5 inline-flex items-center gap-2 transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                <span>{{
                  listing.id === 'brave' ? 'Brave, via Chrome Web Store' : listing.label
                }}</span>
              </a>
              <span
                v-else
                class="min-h-[40px] py-1.5 inline-flex flex-wrap items-center gap-2"
                :class="isLanding ? 'text-white/75' : 'text-wnx-muted'"
              >
                <span>{{ listing.id === 'edge' ? 'Edge' : 'Firefox' }}</span>
                <span
                  class="px-2 py-0.5 rounded-full text-[10px] font-bold"
                  :class="
                    isLanding
                      ? 'bg-[#1447C9] text-[#FACC15] border border-white/20'
                      : 'bg-[#FEF9C3] text-[#0B2E83] border border-[#CA8A04]/40'
                  "
                >
                  Under review
                </span>
              </span>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Revert247/releases"
                target="_blank"
                rel="noopener noreferrer"
                class="min-h-[40px] py-1.5 inline-flex items-center transition-colors"
                :class="isLanding ? 'hover:text-[#FACC15]' : 'hover:text-[#1447C9]'"
              >
                GitHub Releases
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact Card -->
        <div class="md:col-span-2 lg:col-span-3 min-w-0">
          <div
            class="rounded-3xl p-5 sm:p-6 border-2"
            :class="isLanding ? 'bg-[#1447C9] border-white/20' : 'bg-wnx-bg border-wnx-border'"
          >
            <h2
              class="text-xs font-bold uppercase tracking-widest mb-4"
              :class="isLanding ? 'text-[#FACC15]' : 'text-[#0B2E83]'"
            >
              Direct Contact
            </h2>

            <div class="flex flex-col gap-3">
              <a
                href="mailto:ibrahistcg@gmail.com"
                class="group rounded-2xl px-3.5 py-3 transition-colors flex items-center gap-3 min-w-0 bg-white text-[#0B2E83] hover:bg-[#FACC15]"
              >
                <span
                  class="w-9 h-9 rounded-xl bg-[#1447C9] text-white flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="LuMail" class="w-4 h-4" />
                </span>
                <span class="min-w-0">
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-[#1447C9]">
                    Email
                  </span>
                  <span class="block text-xs font-bold font-mono-version truncate text-[#0B2E83]">
                    ibrahistcg@gmail.com
                  </span>
                </span>
              </a>

              <a
                href="tel:+255759628298"
                class="group rounded-2xl px-3.5 py-3 transition-colors flex items-center gap-3 min-w-0 bg-white text-[#0B2E83] hover:bg-[#FACC15]"
              >
                <span
                  class="w-9 h-9 rounded-xl bg-[#FACC15] text-[#0B2E83] flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="LuPhone" class="w-4 h-4" />
                </span>
                <span class="min-w-0">
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-[#1447C9]">
                    Phone
                  </span>
                  <span class="block text-xs font-bold font-mono-version truncate text-[#0B2E83]">
                    +255 759 628 298
                  </span>
                </span>
              </a>

              <a
                href="https://github.com/Ibrahist/Revert247/issues"
                target="_blank"
                rel="noopener noreferrer"
                class="group rounded-2xl px-3.5 py-3 transition-colors flex items-center gap-3 min-w-0 bg-white text-[#0B2E83] hover:bg-[#FACC15]"
              >
                <span
                  class="w-9 h-9 rounded-xl bg-[#0B2E83] text-[#FACC15] flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="SiGithub" class="w-4 h-4" />
                </span>
                <span class="min-w-0">
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-[#1447C9]">
                    Public Support
                  </span>
                  <span class="block text-xs font-bold font-mono-version truncate text-[#0B2E83]">
                    GitHub Issues
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Legal Strip -->
      <div
        class="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t flex items-center justify-center sm:justify-start text-[11px] sm:text-xs text-center sm:text-left"
        :class="isLanding ? 'border-white/15 text-white/75' : 'border-wnx-border text-wnx-muted'"
      >
        <p>
          Revert247 &middot; MIT License &middot; Self-Hosted Fonts (SIL OFL 1.1) &middot; 100%
          Local Analysis
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from '~/composables/useI18n'
import { STORE_LISTINGS } from '~/src/utils/storeListings'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const isLanding = computed(() => route.path === '/')

async function goToSection(id: string): Promise<void> {
  if (route.path !== '/') {
    await router.push('/')
    await nextTick()
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>
