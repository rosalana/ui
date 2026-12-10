<script setup lang="ts">
import { computed, ref } from "vue";
import { UiCombobox, UiLabel, type ComboboxItem } from "@rosalana/ui";

type Member = { id: number; name: string; email: string };

// Stands in for the members endpoint of the real app, see the Code tab.
const everyone: Member[] = [
  { id: 1, name: "Anna Novak", email: "anna@acme.com" },
  { id: 2, name: "Jan Svoboda", email: "jan@acme.com" },
  { id: 3, name: "Petra Dvorak", email: "petra@acme.com" },
  { id: 4, name: "Eva Cerna", email: "eva@acme.com" },
  { id: 5, name: "Tomas Prochazka", email: "tomas@acme.com" },
  { id: 6, name: "Lucie Kucerova", email: "lucie@acme.com" },
  { id: 7, name: "Martin Vesely", email: "martin@acme.com" },
  { id: 8, name: "Tereza Markova", email: "tereza@acme.com" },
];

const memberId = ref<number | undefined>(3);
const members = ref<Member[]>(everyone.filter((p) => p.id === memberId.value));

type MemberItem = ComboboxItem & { email: string; initials: string };

// The picked member is in the first results, so the name shows before any search ran.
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

// Simulated request: waits a moment and honours the abort signal like fetch does.
function request(search: string, signal: AbortSignal) {
  return new Promise<Member[]>((resolve, reject) => {
    const timer = setTimeout(() => {
      const term = search.toLowerCase();
      resolve(everyone.filter((p) => p.name.toLowerCase().includes(term)).slice(0, 5));
    }, 600);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}

async function searchMembers(search: string, signal: AbortSignal) {
  members.value = await request(search, signal);
}

// The reviewer is only searched for once something is typed: nothing is asked before that,
// so the list stays closed until there's a word to search for.
const reviewerId = ref<number | undefined>();
const reviewers = ref<Member[]>([]);

async function searchReviewers(search: string, signal: AbortSignal) {
  if (!search) return void (reviewers.value = []);
  reviewers.value = await request(search, signal);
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
