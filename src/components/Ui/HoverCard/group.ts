import { reactive } from "vue";

/** How long after a hover card closes the next one still opens without a delay, in ms. */
const WARM_FOR = 600;

/**
 * Shared by every hover card on the page. While one is open, or shortly after, the next one opens
 * at once and takes its place, so moving across a row of triggers flows from card to card.
 */
export const hoverCardGroup = reactive({
  /** The card that is open, the others close for it. */
  active: null as symbol | null,
  /** A card was open a moment ago, the next one skips its open delay. */
  warm: false,
});

let coolTimer: ReturnType<typeof setTimeout> | undefined;

export function openCard(id: symbol) {
  clearTimeout(coolTimer);
  hoverCardGroup.active = id;
  hoverCardGroup.warm = true;
}

export function closeCard(id: symbol) {
  if (hoverCardGroup.active !== id) return;
  hoverCardGroup.active = null;
  clearTimeout(coolTimer);
  coolTimer = setTimeout(() => (hoverCardGroup.warm = false), WARM_FOR);
}
