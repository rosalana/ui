<script setup lang="ts">
import { computed, onMounted, ref, useAttrs, watch } from "vue";
import { unrefElement } from "@vueuse/core";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import ImageFallback from "./ImageFallback.vue";
import { loadedImages } from "./sources";

// Attributes like loading, srcset or width belong to the <img>
defineOptions({ inheritAttrs: false });

const SPRING = { type: "spring", stiffness: 200, damping: 30 } as const;

const image = tv({
  slots: {
    root: "relative block overflow-hidden object-cover",
    // Follows object-contain, object-top and the like from the box, so one class styles it all
    img: "block size-full [object-fit:inherit] [object-position:inherit]",
    // Under the loading and the fallback. A size container, for the icon of the fallback.
    surface:
      "absolute inset-0 grid select-none place-items-center bg-muted text-theme [container-type:size]",
  },
  variants: {
    // Without the picture there is no height to go by. Only counts when the app sets none.
    empty: { true: { root: "aspect-video" } },
  },
});

interface Props {
  /** Address of the image. Nothing (`null`, `""`) shows the fallback right away. */
  src?: string | null;
  /** What the image shows, also read when it's not available. `""` for a decoration. */
  alt: string;
  /** Another image to try before the fallback. */
  fallbackSrc?: string | null;
  /** Size, shape, rounding and `object-*`, the same as on an `<img>`. */
  class?: ClassValue;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  load: [event?: Event];
  /** The image is not available, neither is `fallback-src` and the fallback shows. */
  error: [event?: Event];
}>();

const slots = defineSlots<{
  /** Replaces the icon shown when there is no image. The surface under it stays. */
  fallback?: () => unknown;
  /** Replaces the pulsing shown while the image loads, for example with a spinner. */
  loading?: () => unknown;
}>();

const sources = computed(() =>
  [props.src, props.fallbackSrc].filter((source): source is string => !!source),
);

/** Which of the sources is on. Past the last one there is only the fallback. */
const attempt = ref(0);
const current = computed(() => sources.value[attempt.value]);
const status = ref<"loading" | "loaded">(known());

/** An image that was here before is there at once, without the loading. */
function known(): "loading" | "loaded" {
  return current.value && loadedImages.has(current.value) ? "loaded" : "loading";
}

// Sync, so the new <img> never renders with the state of the old one
watch(
  () => [props.src, props.fallbackSrc],
  () => {
    attempt.value = 0;
    status.value = known();
  },
  { flush: "sync" },
);

function onLoad(event?: Event) {
  if (current.value) loadedImages.add(current.value);
  status.value = "loaded";
  emit("load", event);
}

function onError(event?: Event) {
  if (current.value) loadedImages.delete(current.value);
  attempt.value++;
  status.value = known();
  if (!current.value) emit("error", event);
}

// The server-rendered <img> may have loaded or failed before Vue listened to it
const img = ref();
onMounted(async () => {
  const el = unrefElement(img) as HTMLImageElement | undefined;
  if (!el?.complete || status.value === "loaded") return;
  const source = current.value;
  const settled = () => source !== current.value || status.value !== "loading";
  // Not by naturalWidth, an SVG without a size has none
  const failed = await el.decode().then(
    () => false,
    () => true,
  );
  // Its own event came in the meantime, or another image
  if (settled()) return;
  if (failed && !el.naturalWidth) onError();
  else onLoad();
});

const styles = computed(() =>
  image({ empty: !current.value || status.value === "loading" }),
);

const attrs = useAttrs();
/** srcset would win over the address of the fallback image. */
const imgAttrs = computed<Record<string, unknown>>(() =>
  attempt.value === 0 ? attrs : { ...attrs, srcset: undefined },
);
</script>

<template>
  <span
    data-slot="image"
    :data-status="current ? status : 'error'"
    :class="styles.root({ class: props.class })"
  >
    <!-- Hidden until it has loaded and gone once it fails: the browser never gets to show its
         broken image. The key makes a new element for a new address, without the old picture. -->
    <motion.img
      v-if="current"
      ref="img"
      :key="current"
      v-bind="imgAttrs"
      :src="current"
      :alt="alt"
      :initial="{ opacity: status === 'loaded' ? 1 : 0 }"
      :animate="{ opacity: status === 'loaded' ? 1 : 0 }"
      :transition="SPRING"
      :class="styles.img()"
      @load="onLoad"
      @error="onError"
    />
    <span
      v-else
      :class="styles.surface()"
      :role="alt ? 'img' : undefined"
      :aria-label="alt || undefined"
    >
      <slot name="fallback">
        <ImageFallback />
      </slot>
    </span>

    <AnimatePresence :initial="false">
      <motion.span
        v-if="current && status === 'loading'"
        key="loading"
        aria-hidden="true"
        :class="styles.surface()"
        :exit="{ opacity: 0 }"
        :transition="SPRING"
      >
        <slot v-if="slots.loading" name="loading" />
        <span v-else class="size-full animate-pulse bg-foreground/5" />
      </motion.span>
    </AnimatePresence>
  </span>
</template>
