<script setup lang="ts">
import { router } from "@inertiajs/vue3";
import {
  UiPagination,
  UiPaginationEllipsis,
  UiPaginationList,
  UiPaginationListItem,
  UiPaginationNext,
  UiPaginationPrev,
} from "@rosalana/ui";

const props = defineProps<{
  customers: { data: { id: number; name: string }[]; current_page: number; per_page: number; total: number };
}>();

// The server owns the page: visit the new one and let Inertia swap the props.
function go(page: number) {
  router.get("/customers", { page }, { preserveScroll: true, preserveState: true });
}
</script>

<template>
  <div class="w-full max-w-sm space-y-4">
    <ul class="divide-y rounded-xl border text-sm">
      <li v-for="customer in customers.data" :key="customer.id" class="px-4 py-2.5">
        {{ customer.name }}
      </li>
    </ul>

    <UiPagination
      :page="customers.current_page"
      :total="customers.total"
      :items-per-page="customers.per_page"
      :sibling-count="0"
      show-edges
      @update:page="go"
    >
      <UiPaginationList v-slot="{ items }">
        <UiPaginationPrev />
        <template v-for="(item, index) in items" :key="index">
          <UiPaginationListItem v-if="item.type === 'page'" :value="item.value" />
          <UiPaginationEllipsis v-else />
        </template>
        <UiPaginationNext />
      </UiPaginationList>
    </UiPagination>
  </div>
</template>
