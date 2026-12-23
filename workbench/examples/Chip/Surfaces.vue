<script setup lang="ts">
import { UiAvatar, UiAvatarFallback, UiAvatarImage, UiChip } from "@rosalana/ui";

const surfaces = ["bg-background", "bg-muted", "bg-amber-200", "bg-rose-400", "bg-indigo-500", "bg-zinc-900"];
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-3">
    <div v-for="surface in surfaces" :key="surface" class="flex rounded-2xl border border-border p-4" :class="surface">
      <UiChip inset size="lg" position="bottom-right" color="emerald">
        <UiAvatar size="lg">
          <UiAvatarImage src="https://i.pravatar.cc/128?img=45" alt="Lucie Nová" />
          <UiAvatarFallback name="Lucie Nová" />
        </UiAvatar>
      </UiChip>
    </div>
  </div>
</template>
