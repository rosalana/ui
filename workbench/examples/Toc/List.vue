<script setup lang="ts">
import { UiToc, type TocHeading } from "@rosalana/ui";

const headings: TocHeading[] = [
  { id: "list-overview", text: "Overview" },
  { id: "list-plans", text: "Plans" },
  { id: "list-monthly", text: "Monthly billing", level: 3 },
  { id: "list-yearly", text: "Yearly billing", level: 3 },
  { id: "list-invoices", text: "Invoices" },
];

</script>

<template>
  <!-- The docs scroll the article in this box; the code shows it on a whole page. -->
  <div
    class="grid h-80 w-full max-w-xl grid-cols-[minmax(0,1fr)_10rem] gap-6 overflow-y-auto rounded-xl border border-border p-6"
  >
    <article class="space-y-4 text-sm text-theme">
      <h2 id="list-overview" class="text-base font-semibold text-foreground">Overview</h2>
      <p>
        Every workspace has one billing owner who manages the plan, the payment
        method and the invoices. Other admins can see the billing page.
      </p>
      <p>
        Changes to the plan take effect right away, so check the number of
        seats before you invite new colleagues.
      </p>

      <h2 id="list-plans" class="text-base font-semibold text-foreground">Plans</h2>
      <p>
        Each plan comes with a number of seats and storage. You can pay for it
        every month or once a year.
      </p>
      <h3 id="list-monthly" class="font-semibold text-foreground">Monthly billing</h3>
      <p>
        You are charged on the same day every month. Added seats are billed
        for the rest of the month right away.
      </p>
      <h3 id="list-yearly" class="font-semibold text-foreground">Yearly billing</h3>
      <p>
        A yearly plan costs two months less. Seats added during the year are
        billed at the next renewal.
      </p>

      <h2 id="list-invoices" class="text-base font-semibold text-foreground">Invoices</h2>
      <p>
        Invoices are sent to the billing email after every payment. You can
        download all of them from the billing page.
      </p>
      <div class="h-56" />
    </article>

    <aside class="sticky top-0 self-start">
      <UiToc :headings="headings" :offset="24" :hash="false" />
    </aside>
  </div>
</template>
