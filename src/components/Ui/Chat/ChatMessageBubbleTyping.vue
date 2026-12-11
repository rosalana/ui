<script setup lang="ts">
import { computed, inject } from "vue";
import { motion } from "motion-v";
import { useLocale } from "../../../composables/useLocale";
import { CHAT_MESSAGE_CONTEXT } from "./context";
import { CHAT_POP, chatSurface } from "./styles";

/*
 * The dots take turns with two moves: the three roll in a wave, then each dot hops in turn, tap,
 * tap, tap, then the wave again. One cycle is sampled into keyframes per dot and repeats.
 */
const STEPS = 120;
// Each dot rises and settles, a little after the one before it, twice over
const WAVE = { period: 0.9, stagger: 0.15, height: 3, rounds: 2 };
// One dot after another, each landing before the next one goes
const HOP = { start: 2.25, delay: 0.32, length: 0.24, height: 4 };
const CYCLE = 3.5;

function offset(dot: number, time: number) {
  const wave = time - dot * WAVE.stagger;
  if (wave >= 0 && wave < WAVE.period * WAVE.rounds) {
    return -WAVE.height * Math.sin((Math.PI * wave) / WAVE.period) ** 2;
  }
  const hop = time - HOP.start - dot * HOP.delay;
  return hop > 0 && hop < HOP.length ? -HOP.height * Math.sin((Math.PI * hop) / HOP.length) : 0;
}

const round = (value: number) => Math.round(value * 100) / 100;
const times = Array.from({ length: STEPS + 1 }, (_, step) => step / STEPS);
const dots = [0, 1, 2].map((dot) => times.map((time) => round(offset(dot, time * CYCLE))));

const { t } = useLocale();
const message = inject(CHAT_MESSAGE_CONTEXT)!;

const origin = computed(() => (message.align.value === "end" ? "origin-bottom-right" : "origin-bottom-left"));
</script>

<template>
  <motion.div
    role="status"
    data-slot="chat-message-bubble-typing"
    :class="[chatSurface({ variant: message.variant.value, joined: message.align.value }), 'flex h-8 items-center gap-1 px-3.5', origin]"
    :initial="{ opacity: 0, scale: 0.6 }"
    :animate="{ opacity: 1, scale: 1 }"
    :exit="{ opacity: 0, scale: 0.6 }"
    :transition="CHAT_POP"
  >
    <!-- In place of the content while the sender writes it -->
    <motion.span
      v-for="(y, dot) in dots"
      :key="dot"
      aria-hidden="true"
      class="size-1.5 rounded-full bg-theme"
      :animate="{ y }"
      :transition="{ duration: CYCLE, times, ease: 'linear', repeat: Infinity }"
    />
    <span class="sr-only">{{ t("chat.typing") }}</span>
  </motion.div>
</template>
