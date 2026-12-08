<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { AnimatePresence, motion } from "motion-v";
import {
  UiAvatar,
  UiAvatarFallback,
  UiAvatarImage,
  UiButton,
  UiCollapsible,
  UiCollapsibleContent,
  UiCollapsibleTrigger,
  UiIcon,
} from "@rosalana/ui";

const participants = [
  { name: "Marta Kovářová", photo: "https://i.pravatar.cc/80?img=47", muted: false },
  { name: "Tom Novák", photo: "https://i.pravatar.cc/80?img=12", muted: false },
  { name: "Eva Dvořák", photo: null, muted: true },
  { name: "Jan Svoboda", photo: "https://i.pravatar.cc/80?img=59", muted: true },
  { name: "Lucie Horáková", photo: "https://i.pravatar.cc/80?img=32", muted: false },
];

const shown = participants.slice(0, 2);
const more = participants.slice(2);

// The call has been running for a while; the clock ticks on from there.
const elapsed = ref(24 * 60);
const duration = computed(() => {
  const minutes = Math.floor(elapsed.value / 60);
  const seconds = String(elapsed.value % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
});

// The conversation moves between the people with their microphone on.
const voices = participants.filter((person) => !person.muted).map((person) => person.name);
const speaker = ref(voices[0]);

let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  timer = setInterval(() => {
    elapsed.value++;
    if (elapsed.value % 3 === 0) {
      speaker.value = voices[(voices.indexOf(speaker.value) + 1) % voices.length];
    }
  }, 1000);
});
onUnmounted(() => clearInterval(timer));
</script>

<template>
  <UiCollapsible v-slot="{ open }" class="w-full max-w-sm rounded-2xl border bg-background p-2">
    <div class="flex items-center gap-3 px-3 pt-2 pb-3">
      <div class="min-w-0 flex-1">
        <p class="flex items-center gap-2 text-sm font-semibold">
          <span class="size-2 shrink-0 rounded-full bg-destructive shadow-[0_0_8px] shadow-destructive/70" />
          <span class="truncate">Weekly sync</span>
        </p>
        <p class="text-xs text-theme">
          {{ participants.length }} people · <span class="tabular-nums">{{ duration }}</span>
        </p>
      </div>
      <UiCollapsibleTrigger as-child>
        <UiButton variant="ghost" size="icon-sm" :aria-label="open ? 'Show fewer people' : 'Show everyone'">
          <UiIcon :name="open ? 'lucide:chevrons-down-up' : 'lucide:chevrons-up-down'" />
        </UiButton>
      </UiCollapsibleTrigger>
    </div>

    <div v-for="person in shown" :key="person.name" class="flex items-center gap-3 rounded-xl px-3 py-2">
      <div class="relative">
        <AnimatePresence>
          <motion.span
            v-if="speaker === person.name"
            class="absolute -inset-1 rounded-full border-2 border-success"
            :initial="{ opacity: 0, scale: 0.85 }"
            :animate="{ opacity: [1, 0.45, 1], scale: [1, 1.1, 1] }"
            :exit="{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }"
            :transition="{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }"
          />
        </AnimatePresence>
        <UiAvatar class="size-8">
          <UiAvatarImage v-if="person.photo" :src="person.photo" :alt="person.name" />
          <UiAvatarFallback :name="person.name" />
        </UiAvatar>
      </div>
      <p class="min-w-0 flex-1 truncate text-sm font-medium">{{ person.name }}</p>
      <UiIcon
        :name="person.muted ? 'lucide:mic-off' : 'lucide:mic'"
        class="size-4"
        :class="person.muted ? 'text-theme' : 'text-foreground'"
      />
    </div>

    <UiCollapsibleContent>
      <div v-for="person in more" :key="person.name" class="flex items-center gap-3 rounded-xl px-3 py-2">
        <div class="relative">
          <AnimatePresence>
            <motion.span
              v-if="speaker === person.name"
              class="absolute -inset-1 rounded-full border-2 border-success"
              :initial="{ opacity: 0, scale: 0.85 }"
              :animate="{ opacity: [1, 0.45, 1], scale: [1, 1.1, 1] }"
              :exit="{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }"
              :transition="{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }"
            />
          </AnimatePresence>
          <UiAvatar class="size-8">
            <UiAvatarImage v-if="person.photo" :src="person.photo" :alt="person.name" />
            <UiAvatarFallback :name="person.name" />
          </UiAvatar>
        </div>
        <p class="min-w-0 flex-1 truncate text-sm font-medium">{{ person.name }}</p>
        <UiIcon
          :name="person.muted ? 'lucide:mic-off' : 'lucide:mic'"
          class="size-4"
          :class="person.muted ? 'text-theme' : 'text-foreground'"
        />
      </div>
    </UiCollapsibleContent>

    <UiCollapsibleTrigger as-child>
      <UiButton variant="ghost" size="sm" class="mt-1 w-full text-theme">
        {{ open ? "Show less" : `Show ${more.length} more` }}
      </UiButton>
    </UiCollapsibleTrigger>
  </UiCollapsible>
</template>
