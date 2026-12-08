<script setup lang="ts">
import {
  UiBadge,
  UiButton,
  UiIcon,
  UiSheet,
  UiSheetClose,
  UiSheetContent,
  UiSheetDescription,
  UiSheetHeader,
  UiSheetTitle,
  UiSheetTrigger,
} from "@rosalana/ui";

const tournaments = [
  { name: "Spring Cup", icon: "lucide:flower-2", teams: 16, active: true },
  { name: "Summer League", icon: "lucide:sun", teams: 24, active: false },
  { name: "Winter Open", icon: "lucide:snowflake", teams: 12, active: false },
];

const match = [
  { label: "Kick-off", value: "Saturday, 10:00", icon: "lucide:clock" },
  { label: "Court", value: "Hall B, court 2", icon: "lucide:map-pin" },
  { label: "Referee", value: "Tomáš Novák", icon: "lucide:flag" },
];

const shareActions = [
  { label: "Copy link", icon: "lucide:link" },
  { label: "Download PDF", icon: "lucide:file-down" },
  { label: "Print", icon: "lucide:printer" },
];
</script>

<template>
  <div class="flex flex-wrap justify-center gap-3">
    <!-- Right: details of the thing the user clicked -->
    <UiSheet>
      <UiSheetTrigger as-child>
        <UiButton variant="outline">
          <UiIcon name="lucide:panel-right" />
          Right
        </UiButton>
      </UiSheetTrigger>
      <UiSheetContent side="right">
        <UiSheetHeader>
          <UiSheetTitle>Night Owls vs Red Foxes</UiSheetTitle>
          <UiSheetDescription>Quarter-final of the Spring Cup.</UiSheetDescription>
        </UiSheetHeader>
        <UiBadge variant="info" class="self-start">Upcoming</UiBadge>
        <ul class="divide-y rounded-xl border">
          <li v-for="row in match" :key="row.label" class="flex items-center gap-3 px-4 py-3 text-sm">
            <UiIcon :name="row.icon" class="size-4 text-theme" />
            <span class="text-theme">{{ row.label }}</span>
            <span class="ml-auto font-medium">{{ row.value }}</span>
          </li>
        </ul>
      </UiSheetContent>
    </UiSheet>

    <!-- Left: navigation -->
    <UiSheet>
      <UiSheetTrigger as-child>
        <UiButton variant="outline">
          <UiIcon name="lucide:panel-left" />
          Left
        </UiButton>
      </UiSheetTrigger>
      <UiSheetContent side="left">
        <UiSheetHeader>
          <UiSheetTitle>Tournaments</UiSheetTitle>
          <UiSheetDescription>Switch to another tournament you organize.</UiSheetDescription>
        </UiSheetHeader>
        <nav class="-mx-2 grid gap-1">
          <UiSheetClose v-for="item in tournaments" :key="item.name" as-child>
            <button
              class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted"
              :class="item.active && 'bg-primary/10 text-primary hover:bg-primary/15'"
            >
              <UiIcon :name="item.icon" class="size-4" />
              <span class="font-medium">{{ item.name }}</span>
              <span class="ml-auto text-xs" :class="!item.active && 'text-theme'">{{ item.teams }} teams</span>
            </button>
          </UiSheetClose>
        </nav>
      </UiSheetContent>
    </UiSheet>

    <!-- Top: a short message with an action -->
    <UiSheet>
      <UiSheetTrigger as-child>
        <UiButton variant="outline">
          <UiIcon name="lucide:panel-top" />
          Top
        </UiButton>
      </UiSheetTrigger>
      <UiSheetContent side="top">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-warning/10 text-warning">
            <UiIcon name="lucide:alarm-clock" class="size-5" />
          </div>
          <UiSheetHeader class="flex-1">
            <UiSheetTitle>Check-in closes in 30 minutes</UiSheetTitle>
            <UiSheetDescription>3 teams haven't checked in for the Spring Cup yet.</UiSheetDescription>
          </UiSheetHeader>
          <UiSheetClose as-child>
            <UiButton class="mr-8">Remind teams</UiButton>
          </UiSheetClose>
        </div>
      </UiSheetContent>
    </UiSheet>

    <!-- Bottom: quick actions -->
    <UiSheet>
      <UiSheetTrigger as-child>
        <UiButton variant="outline">
          <UiIcon name="lucide:panel-bottom" />
          Bottom
        </UiButton>
      </UiSheetTrigger>
      <UiSheetContent side="bottom">
        <UiSheetHeader>
          <UiSheetTitle>Share the bracket</UiSheetTitle>
          <UiSheetDescription>Send it to the teams or hang it on the wall.</UiSheetDescription>
        </UiSheetHeader>
        <div class="grid grid-cols-3 gap-2">
          <UiSheetClose v-for="action in shareActions" :key="action.label" as-child>
            <button class="flex flex-col items-center gap-2 rounded-xl border p-4 text-sm transition hover:bg-muted active:scale-[0.97]">
              <UiIcon :name="action.icon" class="size-5 text-primary" />
              {{ action.label }}
            </button>
          </UiSheetClose>
        </div>
      </UiSheetContent>
    </UiSheet>
  </div>
</template>
