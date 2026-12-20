<!-- SPDX-License-Identifier: MIT -->
<template>
  <svg
    v-if="monogram"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    class="inline-block shrink-0"
  >
    <rect x="1" y="1" width="22" height="22" rx="6" :fill="color || '#1447C9'" />
    <text
      x="12"
      y="12.5"
      text-anchor="middle"
      dominant-baseline="central"
      fill="#FFFFFF"
      font-family="system-ui, -apple-system, sans-serif"
      font-weight="800"
      :font-size="monogramFontSize"
      letter-spacing="-0.03em"
    >
      {{ monogram }}
    </text>
  </svg>
  <svg
    v-else
    :viewBox="def.viewBox"
    :fill="def.stroke ? 'none' : 'currentColor'"
    :stroke="def.stroke ? 'currentColor' : 'none'"
    :stroke-width="def.stroke ? '2' : undefined"
    :stroke-linecap="def.stroke ? 'round' : undefined"
    :stroke-linejoin="def.stroke ? 'round' : undefined"
    :style="color ? { color } : undefined"
    aria-hidden="true"
    focusable="false"
    class="inline-block shrink-0"
  >
    <component
      :is="child.tag"
      v-for="(child, index) in def.children"
      :key="index"
      v-bind="child.attr"
    />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getBrandIconDef, type AnyBrandIconName } from '~/src/utils/icons'
import type { ReactIconDef } from '~/src/utils/reactIconsData'

const props = defineProps<{
  name: AnyBrandIconName
  color?: string
  monogram?: string
}>()

const def = computed<ReactIconDef>(() => getBrandIconDef(props.name))
const monogramFontSize = computed(() => {
  const len = props.monogram?.length ?? 0
  if (len >= 3) return '7.5'
  if (len === 2) return '9.5'
  return '12'
})
</script>
