import { section, type Article } from "../schema";

export default {
  title: "useCreditCardProvider",
  description: "Tell the card network from a card number while it is being typed.",
  sections: [
    section(
      "usage",
      "Usage",
      "Pass a card number and get back its network: visa, mastercard, amex, discover, jcb or unionpay, or unknown when the digits match none of them. Spaces, dashes and other non-digits are ignored, so the number can be passed exactly as the user typed it. Wrap the call in computed to follow a v-model.",
      `import { computed, ref } from 'vue';
import { useCreditCardProvider } from '@rosalana/ui';

const number = ref('');
const provider = computed(() => useCreditCardProvider(number.value));`,
    ),
    section(
      "detection",
      "Detection",
      "The network is read from the leading digits of the number (the issuer identification number), never from its length, so it is known after the first one to six digits, long before the number is complete. Visa starts with 4, Mastercard with 51-55 or 2221-2720, American Express with 34 or 37, Discover with 6011, 644-649 or 65, JCB with 3528-3589 and UnionPay with 62 or 81. The Discover co-branded UnionPay cards (622126-622925) count as UnionPay. The provider says nothing about whether the number is valid: check its length and checksum separately before sending it anywhere.",
    ),
  ],
  examples: [
    {
      file: "CardNumber",
      title: "Card number",
      description:
        "A checkout card field: the logo of the network appears inside the field as soon as the first digits give it away, and the matching card stays highlighted among the accepted ones below.",
    },
  ],
} satisfies Article;
