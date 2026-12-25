import type { ComputedRef, InjectionKey, Ref } from "vue";

export interface CarouselGestures {
  /** Dragging with a mouse and swiping with a finger. */
  draggable: ComputedRef<boolean>;
  /** Scrolling with a trackpad or a horizontal wheel. */
  scrollable: ComputedRef<boolean>;
}

export const CAROUSEL_GESTURES: InjectionKey<CarouselGestures> = Symbol("carousel-gestures");

/** In a UiCarouselDialog: the shape of all the pictures, or nothing when each keeps its own. */
export const CAROUSEL_FIT: InjectionKey<ComputedRef<{ ratio?: number }>> = Symbol("carousel-fit");

/** Whether the slides are rendered twice, see `useLoopCopies`. */
export const CAROUSEL_COPIES: InjectionKey<Ref<boolean>> = Symbol("carousel-copies");

/** Inside the second round of the slides. */
export const CAROUSEL_COPY: InjectionKey<boolean> = Symbol("carousel-copy");
