<script setup lang="ts">
const image = useTemplateRef("image");

useContextMenu(image, () => [
  { label: "Mirror horizontally", icon: "lucide:flip-horizontal-2", checked: flipX.value, preserve: true, onClick: toggleFlipX },
  { label: "Mirror vertically", icon: "lucide:flip-vertical-2", checked: flipY.value, preserve: true, onClick: toggleFlipY },
  { divider: true },
  { label: "Featured", icon: "lucide:star", checked: featured.value, onClick: toggleFeatured },
  { divider: true },
  { label: "Delete photo", icon: "lucide:trash-2", danger: true, onClick: remove },
]);
</script>

<template>
  <img ref="image" src="https://picsum.photos/id/1043/640/360" />
</template>
