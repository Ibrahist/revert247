<!-- SPDX-License-Identifier: MIT -->
<template>
  <header
    class="sticky top-0 z-50 w-full transition-colors duration-200"
    :class="
      isLanding
        ? 'bg-white dark:bg-[#0B1120] border-b-2 border-[#1447C9]/15 dark:border-white/15'
        : 'bg-wnx-bg border-b border-wnx-border'
    "
  >
    <div
      class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3"
    >
      <!-- Brand Mark -->
      <NuxtLink to="/" class="min-h-[40px] flex items-center gap-2 sm:gap-2.5 group shrink-0">
        <img
          src="/icons/logo.svg"
          alt="Revert247 logo"
          width="34"
          height="34"
          class="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl transition-transform duration-200 group-hover:scale-105"
        />
        <div class="flex items-center gap-1.5 sm:gap-2">
          <span
            class="text-sm sm:text-lg font-bold tracking-tight leading-none transition-colors"
            :class="
              isLanding
                ? 'text-[#0B2E83] dark:text-white group-hover:text-[#1447C9] dark:group-hover:text-[#FACC15]'
                : 'text-wnx-text group-hover:text-[#1447C9]'
            "
          >
            Revert247
          </span>
          <span
            class="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold font-mono-version bg-[#FACC15] text-[#0B2E83]"
          >
            v{{ store.extensionVersion }}
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Center Navigation: Flat Landing Links OR App Route Pills -->
      <nav
        v-if="isLanding"
        aria-label="Homepage sections"
        class="hidden lg:flex items-center gap-1"
      >
        <button
          v-for="sec in sectionItems"
          :key="sec.id"
          type="button"
          :aria-current="activeSection === sec.id ? 'location' : undefined"
          class="min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap"
          :class="
            activeSection === sec.id
              ? 'bg-[#1447C9] text-white'
              : 'text-[#0B2E83] dark:text-white/90 hover:bg-[#1447C9]/10 dark:hover:bg-white/10 hover:text-[#1447C9] dark:hover:text-[#FACC15]'
          "
          @click="goToSection(sec.id)"
        >
          {{ sec.label }}
        </button>

        <NuxtLink
          to="/privacy"
          class="min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap inline-flex items-center text-[#0B2E83] dark:text-white/90 hover:bg-[#1447C9]/10 dark:hover:bg-white/10 hover:text-[#1447C9] dark:hover:text-[#FACC15]"
        >
          {{ t('nav.privacy') }}
        </NuxtLink>
      </nav>

      <nav
        v-else
        :aria-label="t('nav.primaryNav')"
        class="hidden sm:flex items-center gap-1 p-1 rounded-full bg-wnx-surface border border-wnx-border text-xs font-bold"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="min-h-[40px] lg:min-h-[34px] px-3 py-1.5 rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          :class="
            route.path === item.to
              ? 'bg-[#1447C9] text-white'
              : 'text-wnx-muted hover:text-wnx-text hover:bg-wnx-bg'
          "
          :aria-current="route.path === item.to ? 'page' : undefined"
        >
          <ReactIcon :name="item.icon" class="w-3.5 h-3.5" />
          <span>{{ t(item.key) }}</span>
        </NuxtLink>
      </nav>

      <!-- Right Action Controls + Mobile Hamburger Button -->
      <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <NuxtLink
          v-if="isLanding"
          to="/options"
          class="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[#0B2E83] dark:text-white/90 hover:text-[#1447C9] dark:hover:text-[#FACC15] hover:bg-[#1447C9]/10 dark:hover:bg-white/10 transition-colors"
        >
          <ReactIcon
            name="LuSlidersHorizontal"
            class="w-3.5 h-3.5 text-[#1447C9] dark:text-[#FACC15]"
          />
          <span>{{ t('nav.options') }}</span>
        </NuxtLink>

        <button
          v-if="isLanding"
          type="button"
          :aria-label="t('popup.toggleTheme')"
          :title="t('popup.toggleTheme')"
          class="inline-flex items-center justify-center gap-1.5 w-8 h-8 sm:w-auto sm:h-9 sm:px-3 rounded-full text-xs font-bold border-2 transition-colors bg-white dark:bg-[#111827] border-[#1447C9]/25 dark:border-white/20 hover:border-[#1447C9] dark:hover:border-[#FACC15] text-[#0B2E83] dark:text-white"
          @click="store.toggleTheme()"
        >
          <ReactIcon
            :name="store.theme === 'dark' ? 'LuSun' : 'LuMoon'"
            :color="store.theme === 'dark' ? '#FACC15' : '#1447C9'"
            class="w-3.5 h-3.5"
          />
          <span class="hidden sm:inline">{{ store.theme === 'dark' ? 'Light' : 'Dark' }}</span>
        </button>

        <a
          href="https://github.com/Ibrahist/Revert247"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Revert247 GitHub repository"
          class="hidden sm:inline-flex h-9 px-3 rounded-full text-xs font-bold transition-colors items-center gap-1.5 border-2"
          :class="
            isLanding
              ? 'bg-white dark:bg-[#111827] border-[#1447C9]/25 dark:border-white/20 hover:border-[#1447C9] dark:hover:border-[#FACC15] text-[#0B2E83] dark:text-white'
              : 'bg-wnx-surface border-wnx-border hover:border-[#1447C9] text-wnx-text'
          "
        >
          <ReactIcon name="SiGithub" class="w-4 h-4" />
          <span>GitHub</span>
        </a>

        <button
          v-if="isLanding"
          type="button"
          class="h-8 sm:h-9 px-2.5 sm:px-4 rounded-full text-[11px] sm:text-xs font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white transition-colors inline-flex items-center gap-1.5"
          @click="goToSection('install')"
        >
          <ReactIcon name="LuDownload" class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FACC15]" />
          <span>Install Free</span>
        </button>

        <!-- Hamburger Menu Toggle (Mobile & Tablet) -->
        <button
          type="button"
          class="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl border-2 transition-colors"
          :class="[
            isLanding ? 'lg:hidden' : 'sm:hidden',
            isLanding
              ? mobileMenuOpen
                ? 'bg-[#1447C9] border-[#1447C9] text-white'
                : 'bg-white dark:bg-[#111827] border-[#1447C9]/25 dark:border-white/20 text-[#0B2E83] dark:text-white hover:border-[#1447C9]'
              : mobileMenuOpen
                ? 'bg-[#1447C9] border-[#1447C9] text-white'
                : 'bg-wnx-surface border-wnx-border text-wnx-text',
          ]"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-nav-drawer"
          aria-label="Toggle navigation menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg
            v-if="!mobileMenuOpen"
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
          <svg
            v-else
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile & Tablet Hamburger Dropdown Drawer -->
    <div
      v-if="mobileMenuOpen"
      id="mobile-nav-drawer"
      class="border-t-2 px-4 py-3 space-y-2"
      :class="[
        isLanding
          ? 'lg:hidden bg-white dark:bg-[#0B1120] border-[#1447C9]/15 dark:border-white/15'
          : 'sm:hidden bg-wnx-bg border-wnx-border',
      ]"
    >
      <template v-if="isLanding">
        <nav aria-label="Mobile homepage navigation" class="flex flex-col gap-1">
          <button
            v-for="sec in sectionItems"
            :key="sec.id"
            type="button"
            class="w-full px-3.5 py-2 rounded-xl text-xs font-bold text-left transition-colors flex items-center justify-between"
            :class="
              activeSection === sec.id
                ? 'bg-[#1447C9] text-white'
                : 'text-[#0B2E83] dark:text-white hover:bg-[#1447C9]/10 dark:hover:bg-white/10'
            "
            @click="goToSection(sec.id)"
          >
            <span>{{ sec.label }}</span>
            <ReactIcon
              name="LuArrowRight"
              class="w-3.5 h-3.5"
              :class="
                activeSection === sec.id ? 'text-[#FACC15]' : 'text-[#1447C9] dark:text-[#FACC15]'
              "
            />
          </button>
        </nav>

        <div
          class="pt-2 border-t border-[#1447C9]/15 dark:border-white/15 flex flex-wrap items-center gap-2"
        >
          <NuxtLink
            to="/options"
            class="flex-1 px-3 py-2 rounded-xl text-xs font-bold text-center border-2 border-[#1447C9]/20 dark:border-white/20 text-[#0B2E83] dark:text-white hover:border-[#1447C9] inline-flex items-center justify-center gap-1.5"
            @click="mobileMenuOpen = false"
          >
            <ReactIcon
              name="LuSlidersHorizontal"
              class="w-3.5 h-3.5 text-[#1447C9] dark:text-[#FACC15]"
            />
            <span>{{ t('nav.options') }}</span>
          </NuxtLink>

          <NuxtLink
            to="/privacy"
            class="flex-1 px-3 py-2 rounded-xl text-xs font-bold text-center border-2 border-[#1447C9]/20 dark:border-white/20 text-[#0B2E83] dark:text-white hover:border-[#1447C9] inline-flex items-center justify-center gap-1.5"
            @click="mobileMenuOpen = false"
          >
            <ReactIcon
              name="LuShieldCheck"
              class="w-3.5 h-3.5 text-[#1447C9] dark:text-[#FACC15]"
            />
            <span>{{ t('nav.privacy') }}</span>
          </NuxtLink>

          <a
            href="https://github.com/Ibrahist/Revert247"
            target="_blank"
            rel="noopener noreferrer"
            class="flex-1 px-3 py-2 rounded-xl text-xs font-bold text-center border-2 border-[#1447C9]/20 dark:border-white/20 text-[#0B2E83] dark:text-white hover:border-[#1447C9] inline-flex items-center justify-center gap-1.5"
            @click="mobileMenuOpen = false"
          >
            <ReactIcon name="SiGithub" class="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </template>

      <template v-else>
        <nav :aria-label="t('nav.primaryNav')" class="flex flex-col gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors"
            :class="
              route.path === item.to
                ? 'bg-[#1447C9] text-white'
                : 'text-wnx-text hover:bg-wnx-surface'
            "
            @click="mobileMenuOpen = false"
          >
            <ReactIcon :name="item.icon" class="w-3.5 h-3.5" />
            <span>{{ t(item.key) }}</span>
          </NuxtLink>
        </nav>
      </template>
    </div>

    <!-- Solid Flat Yellow Scroll Progress Bar -->
    <div class="w-full h-[3px] bg-transparent overflow-hidden" aria-hidden="true">
      <div
        class="h-full bg-[#FACC15] transition-[width] duration-100 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      />
    </div>

    <slot name="subnav" />
  </header>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from '~/composables/useI18n'
import type { ReactIconName } from '~/src/utils/reactIconsData'
import { useExtensionStore } from '~/stores/extension'

const route = useRoute()
const router = useRouter()
const store = useExtensionStore()
const { t } = useI18n()

const scrollProgress = ref(0)
const activeSection = ref('')
const mobileMenuOpen = ref(false)

const isLanding = computed(() => route.path === '/')

const navItems: Array<{ to: string; key: string; icon: ReactIconName }> = [
  { to: '/', key: 'nav.home', icon: 'LuHouse' },
  { to: '/options', key: 'nav.options', icon: 'LuSlidersHorizontal' },
  { to: '/privacy', key: 'nav.privacy', icon: 'LuShieldCheck' },
]

const sectionItems: Array<{ id: string; label: string }> = [
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'languages-stacks', label: 'Languages & Stacks' },
  { id: 'categories', label: 'Fingerprints' },
]

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false
  },
)

function updateScrollState(): void {
  if (typeof window === 'undefined') return
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value =
    docHeight > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))) : 0

  if (route.path !== '/') {
    activeSection.value = ''
    return
  }

  let current = ''
  const offset = 160
  for (const sec of sectionItems) {
    const el = document.getElementById(sec.id)
    if (!el) continue
    const rect = el.getBoundingClientRect()
    // Only mark a section active while the scroll probe line is inside its bounds,
    // so scrolling into untracked sections (e.g. #install or footer) clears the highlight.
    if (rect.top <= offset && rect.bottom > offset) {
      current = sec.id
    }
  }
  activeSection.value = current
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
  window.addEventListener('resize', updateScrollState, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
  window.removeEventListener('resize', updateScrollState)
})

async function goToSection(id: string): Promise<void> {
  mobileMenuOpen.value = false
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
