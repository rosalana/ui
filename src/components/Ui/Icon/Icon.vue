<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed } from "vue"

interface Props {
  /** Icon name as set:icon (mdi:home), set-icon (mdi-home) works too. */
  name: string
  class?: HTMLAttributes["class"]
}

const props = defineProps<Props>()

const icon = computed(() => (props.name.includes(":") ? props.name : props.name.replace("-", ":")))
</script>

<template>
  <!--
    The iconify-icon web component, defined by the plugin once the app's own icons are registered
    (see loadIcons), draws the SVG into its shadow root on the client. The server
    renders only the element, which hydrates the same whether the icon data is known or not.
    The SVG fills the element, which is 1em by default (see tailwind.css), so any size class or
    a component styling its icons through [data-slot=icon] sizes it.
  -->
  <iconify-icon
    data-slot="icon"
    :icon="icon"
    width="100%"
    height="100%"
    :class="props.class"
  />
</template>
