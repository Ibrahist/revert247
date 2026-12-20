<!-- SPDX-License-Identifier: MIT -->
<template>
  <span
    class="w-8 h-8 rounded-xl bg-white border border-wnx-border shadow-wnx-sm flex items-center justify-center text-wnx-primary shrink-0 select-none"
    aria-hidden="true"
  >
    <ReactIcon
      :name="iconSpec.icon"
      :color="iconSpec.color"
      :monogram="iconSpec.monogram"
      class="w-4 h-4"
    />
  </span>
</template>

<script setup lang="ts">
import type { CategoryId } from '@revert247/fingerprints'
import { computed } from 'vue'
import { getTechnologyReactIcon } from '~/src/utils/icons'

const props = withDefaults(
  defineProps<{
    name: string
    categories?: CategoryId[]
  }>(),
  {
    categories: () => [],
  },
)

const iconSpec = computed(() => getTechnologyReactIcon(props.name, props.categories))
</script>
