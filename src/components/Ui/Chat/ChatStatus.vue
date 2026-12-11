<script setup lang="ts">
import { computed, inject, onMounted, ref } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CHAT_CONTEXT, type ChatMessageAlign, type ChatMessageState } from "./context";

// Its place under the newest message is always kept, so nothing moves when it shows or hides
const chatStatus = tv({
  base: "-mt-3 h-4",
});

const chatStatusText = tv({
  // A new status and the old one on top of each other
  base: "grid text-xs leading-4 font-semibold text-nowrap *:[grid-area:1/1]",
  variants: {
    align: {
      start: "justify-items-start",
      end: "justify-items-end",
    },
  },
});

const chatStatusLabel = tv({
  base: "flex items-baseline gap-1",
  variants: {
    status: {
      delivered: "text-theme",
      read: "text-theme",
      failed: "text-destructive",
    },
  },
});

interface Props {
  /** Where the newest message is on its way to the others. On its way, `sending` and `sent`, it shows nothing. */
  status: ChatMessageState;
  /** The side of the messages it belongs to, the same as their `align`. */
  align?: ChatMessageAlign;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  align: "end",
});

defineSlots<{
  /** Next to the status, in a normal weight, like when it was read. */
  default?(): unknown;
}>();

const { t } = useLocale();
const chat = inject(CHAT_CONTEXT)!;

/*
 * The status of the newest message, under it at the bottom of the chat. It shows while the newest
 * message is on its side: once someone else types or answers, it's gone.
 */
const shown = computed(() => (props.status === "sending" || props.status === "sent" ? undefined : props.status));
const visible = computed(() => !!shown.value && chat.lastMessage.value?.dataset.align === props.align);

// Kept while it fades out
const label = computed<Exclude<ChatMessageState, "sending" | "sent">>(
  (previous) => shown.value ?? previous ?? "delivered",
);

// The chat it mounted with shows it as it is; from then on it comes and goes
const settled = ref(false);
onMounted(() => setTimeout(() => (settled.value = true)));
const initial = computed(() => (settled.value ? { opacity: 0 } : false));
</script>

<template>
  <div data-slot="chat-status" :data-visible="visible || undefined" :class="chatStatus({ class: props.class })">
    <!-- Put it last in the chat, after the messages -->
    <AnimatePresence>
      <motion.p
        v-if="visible"
        role="status"
        :data-status="label"
        :class="chatStatusText({ align })"
        :initial="initial"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.2, ease: 'easeOut' }"
      >
        <!-- A new status fades in from above, the old one fades out below -->
        <AnimatePresence :initial="false">
          <motion.span
            :key="label"
            :class="chatStatusLabel({ status: label })"
            :initial="{ opacity: 0, y: -4 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: 4 }"
            :transition="{ duration: 0.2, ease: 'easeOut' }"
          >
            {{ t(`chat.status.${label}`) }}
            <span class="font-normal empty:hidden"><slot /></span>
          </motion.span>
        </AnimatePresence>
      </motion.p>
    </AnimatePresence>
  </div>
</template>
