export type CreditCardProvider =
  | "visa"
  | "mastercard"
  | "amex"
  | "discover"
  | "jcb"
  | "unionpay"
  | "unknown";

/**
 * Card networks by their issuer identification number (the leading digits). Only the prefix is
 * checked, so the provider is known after the first few digits, while the user is still typing.
 * The order matters where ranges meet: the Discover co-branded UnionPay range (622126-622925)
 * starts with 62 and counts as UnionPay.
 */
const PROVIDERS: [Exclude<CreditCardProvider, "unknown">, RegExp][] = [
  ["amex", /^3[47]/],
  ["jcb", /^35(?:2[89]|[3-8])/],
  ["visa", /^4/],
  ["mastercard", /^(?:5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/],
  ["unionpay", /^(?:62|81)/],
  ["discover", /^(?:6011|64[4-9]|65)/],
];

/**
 * Tells the card network from a card number. Spaces, dashes and any other non-digits are
 * ignored, and `"unknown"` comes back until the digits match a known network.
 */
export function useCreditCardProvider(number: string): CreditCardProvider {
  const digits = number.replace(/\D/g, "");

  return PROVIDERS.find(([, prefix]) => prefix.test(digits))?.[0] ?? "unknown";
}
