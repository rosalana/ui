<script setup lang="ts">
import { computed, ref } from "vue";
import { UiCombobox, UiLabel, type ComboboxItem } from "@rosalana/ui";

type Member = { id: number; name: string; email: string };

// The form holds just the id; the page passes the picked member so it can be shown.
const props = defineProps<{ owner: Member }>();

const memberId = ref<number | undefined>(props.owner.id);
const members = ref<Member[]>([props.owner]);

type MemberItem = ComboboxItem & { email: string; initials: string };

const toItem = (member: Member): MemberItem => ({
    value: member.id,
    label: member.name,
    email: member.email,
    initials: member.name
      .split(" ")
      .map((part) => part[0])
      .join(""),
});

const items = computed(() => members.value.map(toItem));
const reviewerItems = computed(() => reviewers.value.map(toItem));

// Called debounced while typing and once when the list opens. A newer search aborts the
// older one through the signal, so a slow answer never overwrites a newer one.
async function searchMembers(search: string, signal: AbortSignal) {
  const response = await fetch(`/members?search=${encodeURIComponent(search)}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  members.value = await response.json();
}

// The reviewer is only searched for once something is typed: nothing is asked before that.
const reviewerId = ref<number | undefined>();
const reviewers = ref<Member[]>([]);

async function searchReviewers(search: string, signal: AbortSignal) {
  if (!search) return void (reviewers.value = []);
  const response = await fetch(`/members?search=${encodeURIComponent(search)}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  reviewers.value = await response.json();
}
</script>

<template>
  <div class="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="owner">Project owner</UiLabel>
      <UiCombobox
        id="owner"
        v-model="memberId"
        :items="items"
        :search="searchMembers"
        icon="lucide:user"
        placeholder="Search members..."
        clearable
      >
        <template #item="{ item }">
          <span
            class="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium"
          >
            {{ item.initials }}
          </span>
          <div class="flex min-w-0 flex-col">
            <span class="truncate">{{ item.label }}</span>
            <span class="truncate text-xs text-theme">{{ item.email }}</span>
          </div>
        </template>
        <template #empty>No member goes by that name.</template>
      </UiCombobox>
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="reviewer">Reviewer</UiLabel>
      <UiCombobox
        id="reviewer"
        v-model="reviewerId"
        :items="reviewerItems"
        :search="searchReviewers"
        icon="lucide:user"
        placeholder="Type a name..."
        clearable
      >
        <template #item="{ item }">
          <span
            class="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium"
          >
            {{ item.initials }}
          </span>
          <div class="flex min-w-0 flex-col">
            <span class="truncate">{{ item.label }}</span>
            <span class="truncate text-xs text-theme">{{ item.email }}</span>
          </div>
        </template>
        <template #empty>No member goes by that name.</template>
      </UiCombobox>
    </div>
  </div>
</template>
