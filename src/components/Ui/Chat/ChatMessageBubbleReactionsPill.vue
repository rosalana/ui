<script setup lang="ts">
import { computed, inject, type Slots, type VNode } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CHAT_MESSAGE_CONTEXT, slotNodes } from "./context";
import { chatSurface } from "./styles";
import ChatMessageBubbleReactionAvatar from "./ChatMessageBubbleReactionAvatar.vue";

// Comes and goes, while the pill inside changes its size; the two would fight over one transform
const chatMessageBubbleReactionsFrame =
  "absolute -bottom-4 end-2 z-10 flex origin-top-right";

const chatMessageBubbleReactions = tv({
  base: [
    "flex h-6 items-center gap-1 rounded-full px-1.5 text-xs leading-none select-none",
    // Cut into the bubble: a gap of the background around it, the bubble wraps it
    "ring-3 ring-(--chat-cutout,var(--color-background))",
  ],
});

interface Props {
  /** The UiChatMessageBubbleReaction nodes, the oldest first. */
  reactions: VNode[];
  max: number;
  class?: ClassValue;
}

const props = defineProps<Props>();

const { t } = useLocale();
const message = inject(CHAT_MESSAGE_CONTEXT)!;

/** What a reaction holds: its avatar, and the rest, its own look in place of the value. */
function parts(reaction: VNode) {
  const nodes = slotNodes((reaction.children as Slots | null)?.default?.());
  const isAvatar = (node: VNode) => node.type === ChatMessageBubbleReactionAvatar;
  return { avatar: nodes.filter(isAvatar), look: nodes.filter((node) => !isAvatar(node)) };
}

const values = computed(() => props.reactions.map((reaction) => String(reaction.props?.value ?? "")));

/** The kinds of reaction by their value, the most used first, then as they came. */
const kinds = computed(() => {
  const counts = new Map<string, number>();
  for (const value of values.value) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]).map(([value]) => value);
});

/** How each kind looks: the look of its first reaction, if it has one. */
const looks = computed(() => {
  const looks = new Map<string, VNode[]>();
  props.reactions.forEach((reaction, index) => {
    if (!looks.has(values.value[index])) looks.set(values.value[index], parts(reaction).look);
  });
  return looks;
});

// Renders the nodes taken from a reaction where the pill needs them
const Nodes = (nodes: { nodes: VNode[] }) => nodes.nodes;

const shown = computed(() => kinds.value.slice(0, props.max));
const hidden = computed(() => kinds.value.length - shown.value.length);

/*
 * One person's reaction shows their avatar, when it's written in. A count of one says nothing the
 * reaction doesn't, so it never shows.
 */
const single = computed(() => {
  if (props.reactions.length !== 1) return undefined;
  const { avatar } = parts(props.reactions[0]);
  return avatar.length ? avatar : undefined;
});

// Kept while it animates out, after a second reaction took its place
const lastSingle = computed<VNode[]>((previous) => single.value ?? previous ?? []);

const showCount = computed(() => props.reactions.length > 1);

/*
 * What's in the pill, as an attribute: a change of it updates the pill, which measures its size
 * before and after and springs between them. Otherwise only the parts inside would update.
 */
const contents = computed(() => [...shown.value, hidden.value, props.reactions.length, !!single.value].join(" "));

const label = computed(() => `${t("chat.reactions")}: ${values.value.join(" ")}`);

const POP = { type: "spring", stiffness: 500, damping: 28 } as const;
</script>

<template>
  <!-- Reactions already there show as they are, new ones pop in -->
  <AnimatePresence :initial="false">
    <motion.div
      v-if="reactions.length"
      data-slot="chat-message-bubble-reactions"
      :class="chatMessageBubbleReactionsFrame"
      :initial="{ opacity: 0, scale: 0.5 }"
      :animate="{ opacity: 1, scale: 1 }"
      :exit="{ opacity: 0, scale: 0.5 }"
      :transition="POP"
    >
      <motion.div
        layout
        role="img"
        :data-contents="contents"
        :aria-label="label"
        :class="
          chatSurface({
            variant: message.variant.value,
            class: chatMessageBubbleReactions({ class: props.class }),
          })
        "
        :transition="{
          layout: { type: 'spring', stiffness: 500, damping: 35 },
        }"
      >
        <AnimatePresence mode="popLayout" :initial="false">
          <motion.span
            v-for="kind in shown"
            :key="kind"
            layout
            aria-hidden="true"
            class="grid place-items-center"
            :initial="{ opacity: 0, scale: 0.4 }"
            :animate="{ opacity: 1, scale: 1 }"
            :exit="{ opacity: 0, scale: 0.4 }"
            :transition="POP"
          >
            <Nodes v-if="looks.get(kind)?.length" :nodes="looks.get(kind)!" />
            <template v-else>{{ kind }}</template>
          </motion.span>
          <motion.span
            v-if="hidden"
            key="more"
            layout
            aria-hidden="true"
            class="text-[11px] font-medium tabular-nums opacity-50"
            :initial="{ opacity: 0, scale: 0.4 }"
            :animate="{ opacity: 0.5, scale: 1 }"
            :exit="{ opacity: 0, scale: 0.4 }"
            :transition="POP"
          >
            +{{ hidden }}
          </motion.span>
          <motion.span
            v-if="showCount"
            :key="`count-${reactions.length}`"
            layout
            aria-hidden="true"
            class="text-[11px] font-medium tabular-nums opacity-80"
            :initial="{ opacity: 0, y: 4 }"
            :animate="{ opacity: 0.8, y: 0 }"
            :exit="{ opacity: 0, y: -4 }"
            :transition="POP"
          >
            {{ reactions.length }}
          </motion.span>
          <!-- Comes and goes with the rest, so the pill closes up right behind it -->
          <motion.span
            v-if="single"
            key="avatar"
            layout
            class="-me-0.5 grid"
            :initial="{ opacity: 0, scale: 0.4 }"
            :animate="{ opacity: 1, scale: 1 }"
            :exit="{ opacity: 0, scale: 0.4 }"
            :transition="POP"
          >
            <Nodes :nodes="lastSingle" />
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  </AnimatePresence>
</template>
