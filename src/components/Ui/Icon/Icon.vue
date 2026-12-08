<script setup lang="ts">
import "iconify-icon"
import type { HTMLAttributes } from "vue"
import { computed, normalizeClass } from "vue"
import { twMerge } from "tailwind-merge"

interface Props {
  /** Icon name as set:icon (mdi:home), set-icon (mdi-home) works too. */
  name: string
  class?: HTMLAttributes["class"]
}

const props = defineProps<Props>()

// 1em by default so the icon follows the font size, a size class (size-6) replaces it.
const classes = computed(() => twMerge("inline-block size-[1em] shrink-0", normalizeClass(props.class)))

const icon = computed(() => (props.name.includes(":") ? props.name : props.name.replace("-", ":")))
</script>

<template>
  <!--
    The iconify-icon web component draws the SVG into its shadow root on the client. The server
    renders only the element, which hydrates the same whether the icon data is known or not.
    The SVG fills the element, so its size comes from the classes.
  -->
  <iconify-icon
    data-slot="icon"
    :icon="icon"
    width="100%"
    height="100%"
    :class="classes"
  />
</template>
