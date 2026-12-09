<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiRadioGroup, UiRadioGroupItem } from "@rosalana/ui";

const cycles = ["Monthly", "Quarterly", "Yearly"];
const cycle = ref("Yearly");
</script>

<template>
  <div class="grid gap-6">
    <div class="grid gap-3">
      <p id="cycle-label" class="text-sm font-medium">Billing cycle</p>
      <UiRadioGroup v-model="cycle" orientation="horizontal" class="flex gap-5" aria-labelledby="cycle-label">
        <div v-for="item in cycles" :key="item" class="flex items-center gap-2">
          <UiRadioGroupItem :id="`cycle-${item}`" :value="item" />
          <UiLabel :for="`cycle-${item}`">{{ item }}</UiLabel>
        </div>
      </UiRadioGroup>
    </div>

    <div class="grid gap-3">
      <p id="region-label" class="text-sm font-medium">Data region</p>
      <UiRadioGroup default-value="eu" disabled aria-labelledby="region-label">
        <div class="flex items-center gap-2">
          <UiRadioGroupItem id="region-eu" value="eu" />
          <UiLabel for="region-eu">European Union</UiLabel>
        </div>
        <div class="flex items-center gap-2">
          <UiRadioGroupItem id="region-us" value="us" />
          <UiLabel for="region-us">United States</UiLabel>
        </div>
      </UiRadioGroup>
    </div>
  </div>
</template>
