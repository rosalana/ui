<script setup lang="ts">
import { injectCollapsibleRootContext, useId } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { computed, onMounted, ref, watch } from "vue";
import { motion, useReducedMotion } from "motion-v";
import { unrefElement, useEventListener } from "@vueuse/core";

/**
 * Room around the content inside the clipped box, so focus rings and the soft shadows of
 * Buttons, Inputs and Switches (0 4px 20px -4px) are never cut. Negative margins of the same
 * size keep the layout as if it wasn't there.
 */
const BLEED = 12;

const collapsibleContent = tv({
  slots: {
    // Always clipped, so nothing pops in or spills out mid-animation. The box reaches into the
    // bleed over its neighbours (the trigger above), so only the content itself takes the pointer.
    root: "pointer-events-none overflow-hidden",
    bleed: "",
    inner: "pointer-events-auto",
  },
});
const styles = collapsibleContent();

interface Props {
  /** Keeps the content mounted while closed (hidden), e.g. for an animation of your own. */
  forceMount?: boolean;
  /** Goes on the inner wrapper, so padding and gaps never fight the height animation. */
  class?: ClassValue;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  /** The browser found text inside the closed content (unmount-on-hide="false") and opened it. */
  contentFound: [];
}>();

// The trigger points at this id with aria-controls.
const root = injectCollapsibleRootContext();
root.contentId ||= useId(undefined, "reka-collapsible-content");

const open = computed(() => root.open.value);
// Closed content stays in the DOM when forced or when the browser should still find its text.
const keepMounted = computed(() => props.forceMount || !root.unmountOnHide.value);

// One element for the whole life of an open/close: it stays until the closing animation
// ends, so toggling again mid-way just turns the same animation around.
const present = ref(open.value);
watch(open, (value) => {
  if (value) present.value = true;
});
// motion-v also reports a finished animation when the content only re-renders while the real one
// still runs, so the height says whether it's really closed. The real end is reported later.
function onAnimationComplete() {
  const height = unrefElement(element)?.offsetHeight ?? 0;
  if (!open.value && height <= BLEED) present.value = false;
}

// On its way out the content is only a picture: no clicks, no focus. Not once it's closed,
// the browser couldn't find text in content kept in the DOM for that.
const leaving = computed(() => present.value && !open.value);

// What renders with the component is just there (open or closed); later mounts animate in.
const animateOnMount = ref(false);
onMounted(() => (animateOnMount.value = true));

const element = ref<HTMLElement>();
useEventListener(element, "beforematch", () => {
  root.onOpenToggle();
  emit("contentFound");
});

// The top bleed is a fixed negative margin, so the content never slides; the box opens from
// the height of that bleed (an empty strip) instead of 0. The bottom margin follows the height,
// so closed takes no space and open takes exactly the content. Lengths are px strings: motion
// can't animate from a bare non-zero number to `auto`, and leaves a numeric margin out of the
// first render, which made content that starts open 12px taller than after a toggle.
const closed = { height: `${BLEED}px`, marginBottom: "0px", opacity: 0, y: -4 };
const shown = { height: "auto", marginBottom: `-${BLEED}px`, opacity: 1, y: 0 };

const reducedMotion = useReducedMotion();
const size = { type: "spring" as const, stiffness: 400, damping: 36 };
const transition = computed(() =>
  reducedMotion.value
    ? { duration: 0 }
    : {
        height: size,
        marginBottom: size,
        opacity: { duration: 0.2 },
        y: { type: "spring" as const, stiffness: 400, damping: 30 },
      },
);
</script>

<template>
  <motion.div
    v-if="present || keepMounted"
    :id="root.contentId"
    ref="element"
    data-slot="collapsible-content"
    :data-state="open ? 'open' : 'closed'"
    :data-disabled="root.disabled?.value ? '' : undefined"
    :inert="leaving || undefined"
    :hidden="present ? undefined : root.unmountOnHide.value ? '' : 'until-found'"
    :initial="animateOnMount ? closed : false"
    :animate="open ? shown : closed"
    :transition="transition"
    :class="styles.root()"
    :style="{ marginInline: `-${BLEED}px`, marginTop: `-${BLEED}px` }"
    @animation-complete="onAnimationComplete"
  >
    <div :class="styles.bleed()" :style="{ padding: `${BLEED}px` }">
      <div :class="styles.inner({ class: props.class })">
        <slot />
      </div>
    </div>
  </motion.div>
</template>
