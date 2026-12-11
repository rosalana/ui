<script setup lang="ts">
import { computed, inject, nextTick, watch } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import UiIcon from "../Icon/Icon.vue";
import { CHAT_CONTEXT } from "./context";

const chatLoading = tv({
  base: "flex justify-center py-1 text-theme",
});

interface Props {
  /** Forces the state. Left undefined, it shows while the `loading` of `UiChat` is on. */
  loading?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  loading: undefined,
});

const { t } = useLocale();
const chat = inject(CHAT_CONTEXT)!;

const visible = computed(() => props.loading ?? chat.loading.value);

// Scrolled all the way up, the view stays at the top as it comes, so it's in sight
watch(visible, async (shown) => {
  const el = chat.content.value?.parentElement;
  if (!shown || !el || el.scrollHeight - el.clientHeight - Math.abs(el.scrollTop) > 1) return;
  await nextTick();
  el.scrollTop = -(el.scrollHeight - el.clientHeight);
});
</script>

<template>
  <div data-slot="chat-loading-frame" class="empty:hidden">
    <!-- Put it first in the chat, above the oldest message, where the older ones arrive. Empty, it
         takes no room in the chat, not even its gap -->
    <AnimatePresence>
      <motion.div
        v-if="visible"
        role="status"
        data-slot="chat-loading"
        :class="chatLoading({ class: props.class })"
        :initial="{ opacity: 0, scale: 0.6 }"
        :animate="{ opacity: 1, scale: 1 }"
        :exit="{ opacity: 0, scale: 0.6 }"
        :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
      >
        <slot>
          <UiIcon name="lucide:loader" class="size-4 animate-spin" />
        </slot>
        <span class="sr-only">{{ t("chat.loading") }}</span>
      </motion.div>
    </AnimatePresence>
  </div>
</template>
