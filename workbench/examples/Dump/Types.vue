<script setup lang="ts">
import { Dump } from "@rosalana/ui";

const workspace: Record<string, unknown> = {
  name: "Acme",
  created: new Date("2019-03-14T10:00:00Z"),
  storageUsed: 42.5,
  seats: 1n,
  active: true,
  deletedAt: undefined,
  logo: null,
  pattern: /^A\w+/i,
  plan: Symbol("pro"),
  average: NaN,
  quota: Infinity,
  rename: (name: string) => name.trim(),
  members: ["Ada", "Linus", "Grace"],
};

// A reference back to the parent is marked as circular instead of looping forever.
workspace.self = workspace;
</script>

<template>
  <Dump :dump="workspace" title="Every kind of value" :auto-collapse="0" class="w-full" />
</template>
