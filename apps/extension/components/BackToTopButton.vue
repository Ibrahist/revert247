<!-- SPDX-License-Identifier: MIT -->
<template>
  <button
    type="button"
    aria-label="Back to top"
    title="Back to top"
    :tabindex="visible ? 0 : -1"
    :aria-hidden="!visible"
    class="r247-surface-blue fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1447C9] hover:bg-[#0B2E83] text-[#FACC15] border-2 border-[#0B2E83] shadow-[0_6px_0_0_rgba(11,46,131,0.22)] flex items-center justify-center transition-all duration-200"
    :class="
      visible
        ? 'opacity-100 translate-y-0 pointer-events-auto'
        : 'opacity-0 translate-y-3 pointer-events-none'
    "
    @click="scrollToTop"
  >
    <svg
      class="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="6 11 12 5 18 11" />
    </svg>
  </button>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const visible = ref(false)

function updateVisibility(): void {
  if (typeof window === 'undefined') return
  visible.value = window.scrollY > 320
}

function scrollToTop(): void {
  if (typeof window === 'undefined') return
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? 'auto' : 'smooth',
  })
}

onMounted(() => {
  updateVisibility()
  window.addEventListener('scroll', updateVisibility, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateVisibility)
})
</script>
