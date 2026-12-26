import { section, type ComponentArticle } from "../schema";

export default {
  category: "Data display",
  description: "Slides moved by dragging, swiping, buttons or on their own.",
  guidance:
    "Put a UiCarouselItem for every slide into UiCarouselContent. Everything else is optional and goes anywhere inside UiCarousel: UiCarouselPrevious, UiCarouselNext, UiCarouselIndicators and UiCarouselToggle. Give UiCarousel an aria-label, and item-count when the page is rendered on the server, so the indicators and labels are there from the start.",
  sections: [
    section(
      "layout",
      "Slides and their size",
      "A slide takes the whole view. Show more of them with a basis class on UiCarouselItem, also per breakpoint, and set the space between them with gap in px. The gap is already counted in, so basis-1/3 fits exactly three. slides-to-scroll says how many slides one step moves, \"auto\" moves by as many as fit. auto-height gives the carousel the height of the current slide. UiCarouselContent has round corners, so a slide on its way is never cut off sharp; give it the same rounded-* class as the slides, and overflow-visible when their shadow should show around it.",
      `<UiCarousel slides-to-scroll="auto" :gap="24">
  <UiCarouselContent>
    <UiCarouselItem v-for="project in projects" :key="project.id" class="sm:basis-1/2 lg:basis-1/3">
      …
    </UiCarouselItem>
  </UiCarouselContent>
</UiCarousel>`,
      "vue-html",
    ),
    section(
      "controls",
      "Controls",
      "Next to the slides the controls are plain elements for your layout. In the overlay slot of UiCarouselContent they take their place over the slides by themselves; your own elements there need a position, and pointer-events-auto when they can be clicked.",
      `<UiCarouselContent>
  <UiCarouselItem>…</UiCarouselItem>
  <template #overlay>
    <UiCarouselPrevious />
    <UiCarouselNext />
  </template>
</UiCarouselContent>`,
      "vue-html",
    ),
    section(
      "indicators",
      "Indicators and thumbnails",
      "The dots come by themselves. The default slot draws an indicator of your own: a number, or a UiImage as a thumbnail, which makes the carousel a gallery. It gets index, active and item, the index of the first slide of the step. When the indicators don't fit, the strip scrolls: the current one moves to the middle by itself, the ends fade where there are more, and it can be scrolled by hand without changing the slide.",
      `<UiCarouselIndicators v-slot="{ item, active }">
  <UiImage
    :src="photos[item]?.thumbnail"
    alt=""
    class="h-12 w-16 rounded-lg"
    :class="active ? 'ring-2 ring-primary' : 'opacity-60'"
  />
</UiCarouselIndicators>`,
      "vue-html",
    ),
    section(
      "dialog",
      "Over the whole screen",
      "Wrap the carousel in UiCarouselDialog to open it over the page, with nothing around the slides. The page stays visible behind, so give your own texts there a background; the arrows, and the dots in the overlay slot, have one. Open it with v-model:open or put a button in the trigger slot. The carousel is created on every opening, so set its v-model first and it opens on that slide. The arrow keys work right away; Escape, the cross and a click next to the slides close it. size sets how much of the screen it takes. A UiImage put right in a slide needs only its rounding: the dialog fits it into that size whole and in its own shape, whatever the users uploaded, and the overlay with the arrows stays at its edges. Set ratio to give all the pictures one shape instead, cropped to it. title names it for screen readers.",
      `<UiCarouselDialog v-model:open="open" size="lg" title="Company offsite">
  <UiCarousel v-model="current">
    <UiCarouselContent>
      <UiCarouselItem v-for="photo in photos" :key="photo.id">
        <UiImage :src="photo.url" :alt="photo.name" class="rounded-xl" />
      </UiCarouselItem>
    </UiCarouselContent>
  </UiCarousel>
</UiCarouselDialog>`,
      "vue-html",
    ),
    section(
      "state",
      "Reading and changing the slide",
      "v-model holds the index of the current step, which is a group of slides when slides-to-scroll is more than one. It changes already on the way, @settle comes once the slides rest. The default slot of UiCarousel gives you modelValue, snapCount, canScrollPrev, canScrollNext, scrollPrev, scrollNext and scrollTo for controls of your own.",
    ),
    section(
      "motion",
      "Movement",
      "The slides are moved by a spring that takes over the speed of a drag. A drag can go over any number of slides and ends at the one where it was let go, a swipe of a finger moves by one unless skip-snaps is on. loop goes around without an end, in both directions and by any gesture, already with two slides that take the whole view. Those two are rendered twice to have what to show on both sides, so keep their state outside of them. With more slides at once there has to be one step hidden on each side, otherwise the end runs back to the start and auto-scroll stops there, fade makes the slides give way to each other in place, and turns off dragging and scrolling at the same time. With reduced motion set in the system the slides change at once.",
    ),
    section(
      "gestures",
      "Dragging and scrolling",
      "The slides can be dragged with a mouse or swiped with a finger (draggable) and scrolled with a trackpad (scrollable). Turn off either of them, or both to leave the slides only to the controls, the keyboard and the app. With fade both are off from the start, because the slides don't move; set draggable or scrollable there to go between them with a gesture again. wheel is a separate option for an ordinary mouse wheel. disabled turns off everything at once, also the controls, links in the slides and the pause under the mouse; the carousel looks the same and only moves on its own or by v-model. Screen readers skip it then, so keep it for decoration.",
      `<!-- Only the controls -->
<UiCarousel :draggable="false" :scrollable="false">

<!-- Faded slides that can be swiped -->
<UiCarousel fade draggable>

<!-- Only runs, nothing can touch it -->
<UiCarousel disabled loop auto-scroll>`,
      "vue-html",
    ),
    section(
      "autoplay",
      "Moving on its own",
      "autoplay goes to the next slide on an interval and the current dot fills up until then, auto-scroll moves the slides all the time. Both wait while the mouse is over the carousel or it is out of view, and stop for good on keyboard focus, with reduced motion and after the user moves the slides (stopOnInteraction: false turns the last one off). Add a UiCarouselToggle to anything that carries information, so it can be stopped. v-model:playing controls it from the app.",
      `<UiCarousel loop :autoplay="{ delay: 5000 }">`,
      "vue-html",
    ),
    section(
      "keyboard",
      "Keyboard",
      "With the slides focused the arrow keys move by one step, Home and End go to the first and the last one. The indicators work like tabs, with one stop and arrows between them. Slides out of view can't be focused.",
    ),
  ],
  examples: [
    {
      file: "Basic",
      title: "Product updates",
      description: "Drag the slides, or use the arrows in the overlay and the indicators below.",
    },
    {
      file: "Multiple",
      title: "More slides at once",
      description: "The number of cards depends on the width and a step moves by all that fit.",
    },
    {
      file: "Autoplay",
      title: "Slideshow",
      description: "autoplay with loop, and a toggle that pauses it.",
    },
    {
      file: "Tour",
      title: "Getting started tour",
      description: "fade turns off dragging and scrolling, so only the buttons and the indicators move the steps. auto-height fits each of them.",
    },
    {
      file: "Thumbnails",
      title: "Gallery with thumbnails",
      description:
        "The strip of thumbnails follows the current photo, a counter is in the overlay.",
    },
    {
      file: "Gallery",
      title: "Gallery",
      description: "A grid of photos. A click opens it in UiCarouselDialog, in the size picked above the photos. Every photo is seen whole, a portrait too. Fixed ratio gives them all one shape instead.",
      preview: "fill",
    },
    {
      file: "Numbers",
      title: "Your own indicators",
      description: "Page numbers of a long document from the slot of the indicators.",
    },
    {
      file: "Vertical",
      title: "Vertical",
      description: "The content has a set height, wheel lets a mouse wheel page through.",
    },
    {
      file: "AutoScroll",
      title: "Continuous",
      description: "auto-scroll with loop for a row of integrations. With disabled it just runs, the mouse neither stops nor drags it.",
    },
  ],
} satisfies ComponentArticle;
