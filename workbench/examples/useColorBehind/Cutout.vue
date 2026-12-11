<script setup lang="ts">
import { ref } from "vue";
import { UiAvatar, UiAvatarFallback, UiAvatarImage, UiButton, UiIcon, useColorBehind } from "@rosalana/ui";

const colors = ["#fafaf9", "#e0e7ff", "#fde68a", "#fb7185", "#0ea5e9", "#6366f1", "#7c2d12", "#1e1b4b", "#18181b"];

const surface = ref(colors[1]);
const avatar = ref<HTMLElement | null>(null);
// The surface is set from a ref, which tells it to read again
const { color } = useColorBehind(avatar, surface);

function shuffle() {
  const others = colors.filter((other) => other !== surface.value);
  surface.value = others[Math.floor(Math.random() * others.length)];
}
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <UiButton variant="outline" @click="shuffle">
      <UiIcon name="lucide:shuffle" />
      Shuffle
    </UiButton>
    <div class="rounded-2xl border p-3" :style="{ backgroundColor: surface }">
      <div ref="avatar" class="relative">
        <UiAvatar class="size-24">
          <UiAvatarImage src="https://i.pravatar.cc/128?img=45" alt="Lucie Nová" />
          <UiAvatarFallback name="Lucie Nová" />
        </UiAvatar>
        <span
          class="absolute end-1 bottom-1 size-5 rounded-full bg-success ring-4 ring-(--cutout)"
          :style="{ '--cutout': color }"
        />
      </div>
    </div>
    <div class="flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-border bg-background px-3 py-2 shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40">
      <span class="size-5 shrink-0 rounded-md border" :style="{ backgroundColor: color }" />
      <code class="font-mono text-xs text-theme">{{ color }}</code>
    </div>
  </div>
</template>
