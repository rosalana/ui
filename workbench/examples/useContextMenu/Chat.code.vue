<script setup lang="ts">
const bubbles = useTemplateRef("bubbles");

// One call for every message; the items depend on whose message it is
useContextMenu(bubbles, (bubble) => {
  const message = find(bubble.dataset.message);
  return [
    { label: "Reply", icon: "lucide:reply", hidden: message.mine, onClick: () => reply(message) },
    { label: message.pinned ? "Unpin" : "Pin", icon: "lucide:pin", onClick: () => togglePin(message) },
    { label: "Edit", icon: "lucide:pencil", hidden: !message.mine, onClick: () => edit(message) },
    { label: "Delete", icon: "lucide:trash-2", danger: true, hidden: !message.mine, onClick: () => remove(message) },
  ];
});
</script>

<template>
  <div v-for="message in messages" ref="bubbles" :data-message="message.id">
    {{ message.text }}
    <!-- Keeps the browser's menu -->
    <a v-if="message.link" data-prevent-context-menu :href="message.link">{{ message.link }}</a>
  </div>

  <!-- Editable fields keep it too -->
  <UiInput v-model="draft" placeholder="Message #product-team" />
</template>
