<script setup lang="ts">
import { Dump } from "@rosalana/ui";

const project = {
  id: 42,
  name: "Website redesign",
  archived: false,
  budget: null,
  owner: { id: 7, name: "Eliska Novakova", email: "eliska@example.com" },
  members: [
    { id: 1, name: "Anna Novak", tasks: 11, active: true },
    { id: 2, name: "Jan Svoboda", tasks: 12, active: false },
    { id: 3, name: "Petra Dvorak", tasks: 10, active: true },
  ],
  tags: ["design", "frontend"],
};
</script>

<template>
  <Dump :dump="project" title="Project" :auto-collapse="2" class="w-full" />
</template>
