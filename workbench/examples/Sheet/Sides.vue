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

const workspaces = [
  { name: "Acme Inc.", icon: "lucide:building-2", members: 24, active: true },
  { name: "Marketing", icon: "lucide:megaphone", members: 8, active: false },
  { name: "Personal", icon: "lucide:user", members: 1, active: false },
];

const invoice = [
  { label: "Issued", value: "March 1, 2026", icon: "lucide:calendar" },
  { label: "Plan", value: "Pro, yearly", icon: "lucide:sparkles" },
  { label: "Amount", value: "$480.00", icon: "lucide:credit-card" },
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
          <UiSheetTitle>Invoice #1042</UiSheetTitle>
          <UiSheetDescription>Billed to Acme Inc.</UiSheetDescription>
        </UiSheetHeader>
        <UiBadge variant="success" class="self-start">Paid</UiBadge>
        <ul class="divide-y rounded-xl border">
          <li v-for="row in invoice" :key="row.label" class="flex items-center gap-3 px-4 py-3 text-sm">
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
          <UiSheetTitle>Workspaces</UiSheetTitle>
          <UiSheetDescription>Switch to another workspace you belong to.</UiSheetDescription>
        </UiSheetHeader>
        <nav class="-mx-2 grid gap-1">
          <UiSheetClose v-for="item in workspaces" :key="item.name" as-child>
            <button
              class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted"
              :class="item.active && 'bg-primary/10 text-primary hover:bg-primary/15'"
            >
              <UiIcon :name="item.icon" class="size-4" />
              <span class="font-medium">{{ item.name }}</span>
              <span class="ml-auto text-xs" :class="!item.active && 'text-theme'">{{ item.members }} members</span>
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
            <UiIcon name="lucide:hourglass" class="size-5" />
          </div>
          <UiSheetHeader class="flex-1">
            <UiSheetTitle>Your trial ends in 3 days</UiSheetTitle>
            <UiSheetDescription>Upgrade to keep your projects and invite more people.</UiSheetDescription>
          </UiSheetHeader>
          <UiSheetClose as-child>
            <UiButton class="mr-8">Upgrade</UiButton>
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
          <UiSheetTitle>Share report</UiSheetTitle>
          <UiSheetDescription>Send the monthly report to your team.</UiSheetDescription>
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
