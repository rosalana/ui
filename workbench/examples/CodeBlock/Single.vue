<script setup lang="ts">
import { UiCodeBlock } from "@rosalana/ui";

const code = `import { useForm } from "@inertiajs/vue3";

const form = useForm({ name: "", visibility: "private" });

function create() {
  form.post("/projects", {
    onSuccess: () => form.reset(),
  });
}`;
</script>

<template>
  <UiCodeBlock
    class="w-full max-w-xl"
    :code="code"
    language="ts"
    filename="createProject.ts"
    line-numbers
  />
</template>
