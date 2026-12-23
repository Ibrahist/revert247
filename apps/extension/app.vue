<!-- SPDX-License-Identifier: MIT -->
<template>
  <div
    v-if="inExtension"
    class="wnx-ext-mode bg-wnx-bg text-wnx-text font-sans overflow-x-clip"
    :class="isExtensionPopup ? 'w-[760px] min-h-[480px]' : 'min-h-screen w-full'"
  >
    <NuxtPage
      v-if="route.path === '/popup' || route.path === '/options' || route.path === '/privacy'"
    />
  </div>
  <div
    v-else-if="isLandingRoute"
    class="min-h-screen w-full overflow-x-clip bg-white text-[#0B2E83] font-sans flex flex-col"
  >
    <NuxtPage />
    <BackToTopButton />
  </div>
  <div
    v-else
    class="min-h-screen w-full overflow-x-clip bg-wnx-bg text-wnx-text font-sans flex flex-col"
  >
    <NuxtPage />
    <BackToTopButton />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { isBrowserExtensionContext } from '~/src/utils/env'
import { useExtensionStore } from '~/stores/extension'

const route = useRoute()
const router = useRouter()
const store = useExtensionStore()

const EXTENSION_ROUTES = new Set(['/popup', '/options', '/privacy'])
const inExtension = isBrowserExtensionContext()
const isExtensionPopup = computed(() => inExtension && route.path === '/popup')
const isLandingRoute = computed(() => !inExtension && route.path === '/')

if (inExtension && !EXTENSION_ROUTES.has(route.path)) {
  void router.replace('/popup')
}

watch(
  () => route.path,
  (path) => {
    if (inExtension && !EXTENSION_ROUTES.has(path)) {
      void router.replace('/popup')
    }
  },
)

onMounted(async () => {
  if (inExtension && !EXTENSION_ROUTES.has(route.path)) {
    await router.replace('/popup')
  }
  await store.hydrate()
  if (!inExtension && typeof document !== 'undefined') {
    document.documentElement.classList.remove('dark')
  }
})
</script>
