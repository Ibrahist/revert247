// SPDX-License-Identifier: MIT
import { nextTick, onBeforeUnmount, onMounted } from 'vue'

/**
 * Progressive scroll-reveal composable:
 * keeps `[data-reveal]` elements visible by default (for reduced motion, print, crawlers, and slow JS)
 * and animates only elements still below the fold on initial paint, revealing them permanently once
 * scrolled into or above the viewport.
 */
export function useScrollReveal(): void {
  let observer: IntersectionObserver | null = null

  onMounted(async () => {
    await nextTick()
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      return
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (targets.length === 0) return

    document.documentElement.classList.add('wnx-reveal-ready')

    const vh = window.innerHeight || 800
    const pending: HTMLElement[] = []

    for (const el of targets) {
      const rect = el.getBoundingClientRect()
      // Reveal immediately if already inside or above the current viewport
      if (rect.top < vh * 0.96) {
        delete el.dataset.revealPending
      } else {
        el.dataset.revealPending = 'true'
        pending.push(el)
      }
    }

    if (pending.length === 0) return

    observer = new IntersectionObserver(
      (entries) => {
        const currentVh = window.innerHeight || 800
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          // Reveal when entering the viewport OR if already scrolled past above it
          if (entry.isIntersecting || entry.boundingClientRect.top < currentVh) {
            delete el.dataset.revealPending
            observer?.unobserve(el)
          }
        }
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -4% 0px',
      },
    )

    for (const el of pending) {
      observer.observe(el)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })
}
