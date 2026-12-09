<script setup lang="ts">
import { ref } from "vue";
import { UiButton, UiCheckbox, UiLabel, useSelect } from "@rosalana/ui";

type Service = { id: number; name: string; latency: string };

const services = ref<Service[]>([
  { id: 1, name: "API", latency: "120 ms" },
  { id: 2, name: "Web app", latency: "85 ms" },
  { id: 3, name: "Email delivery", latency: "240 ms" },
]);

// getKey keeps a service selected when the list is replaced by fresh objects.
const { selected, select, isSelected } = useSelect(services, { getKey: (service) => service.id });

// Stands in for the reload of the live status from the server.
function refresh() {
  services.value = services.value.map((service) => ({
    ...service,
    latency: `${60 + Math.floor(Math.random() * 200)} ms`,
  }));
}
</script>

<template>
  <div class="w-full max-w-sm space-y-4">
    <ul class="divide-y divide-border rounded-xl border">
      <li v-for="service in services" :key="service.id" class="flex items-center gap-3 px-4 py-3">
        <UiCheckbox
          :id="`service-${service.id}`"
          :model-value="isSelected(service)"
          @update:model-value="select(service, 'ctrl')"
        />
        <UiLabel :for="`service-${service.id}`" class="flex-1">{{ service.name }}</UiLabel>
        <span class="text-sm text-theme tabular-nums">{{ service.latency }}</span>
      </li>
    </ul>
    <div class="flex items-center justify-between gap-3">
      <span class="text-sm text-theme">{{ selected.length }} watched</span>
      <UiButton variant="outline" size="sm" @click="refresh">Refresh status</UiButton>
    </div>
  </div>
</template>
