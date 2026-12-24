import type { ComputedRef, InjectionKey } from "vue";

export interface CarouselGestures {
  /** Dragging with a mouse and swiping with a finger. */
  draggable: ComputedRef<boolean>;
  /** Scrolling with a trackpad or a horizontal wheel. */
  scrollable: ComputedRef<boolean>;
}

export const CAROUSEL_GESTURES: InjectionKey<CarouselGestures> = Symbol("carousel-gestures");
