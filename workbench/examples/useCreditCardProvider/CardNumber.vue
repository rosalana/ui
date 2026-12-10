<script setup lang="ts">
import { computed, ref } from "vue";
import { motion } from "motion-v";
import { UiButton, UiIcon, UiInput, UiLabel, useCreditCardProvider, type CreditCardProvider } from "@rosalana/ui";

const number = ref("");

const provider = computed(() => useCreditCardProvider(number.value));

const cards: { provider: Exclude<CreditCardProvider, "unknown">; icon: string }[] = [
  { provider: "visa", icon: "logos:visa" },
  { provider: "mastercard", icon: "logos:mastercard" },
  { provider: "amex", icon: "logos:amex" },
  { provider: "discover", icon: "logos:discover" },
  { provider: "jcb", icon: "logos:jcb" },
  { provider: "unionpay", icon: "logos:unionpay" },
];

// Made-up numbers that start like a real card of each network. They pass no checksum.
const testNumbers = [
  "4010 7151 0411 2852",
  "5229-8570-2159-2255",
  "3751 887813 27580",
  "6011-1181-2770-1450",
  "3562 3984 4955 0872",
  "6243-6441-0357-2482",
];

const card = computed(() => cards.find((item) => item.provider === provider.value));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <UiLabel for="card-number">Card number</UiLabel>

    <UiInput
      id="card-number"
      v-model="number"
      inputmode="numeric"
      autocomplete="cc-number"
      maxlength="23"
      placeholder="1234 5678 9012 3456"
      :icon="card?.icon ?? 'lucide:credit-card'"
      class="[&_input]:tabular-nums"
    />

    <div class="mt-4 flex flex-col gap-2">
      <span class="text-xs text-theme">Test numbers</span>
      <div class="grid grid-cols-2 gap-1.5">
        <UiButton
          v-for="test in testNumbers"
          :key="test"
          variant="outline"
          size="xs"
          class="justify-start font-mono tabular-nums"
          @click="number = test"
        >
          {{ test }}
        </UiButton>
      </div>
    </div>
  </div>
</template>
