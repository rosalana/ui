<script setup lang="ts">
import { UiTocIsland, type TocHeading } from "@rosalana/ui";

const headings: TocHeading[] = [
  { id: "island-intro", text: "Getting started" },
  { id: "island-members", text: "Invite your colleagues" },
  { id: "island-roles", text: "Assign roles", level: 3 },
  { id: "island-integrations", text: "Connect integrations" },
  { id: "island-billing", text: "Set up billing" },
];

</script>

<template>
  <div class="w-full max-w-xl">
    <article class="space-y-4 text-sm text-theme">
      <h2 id="island-intro" class="text-base font-semibold text-foreground">Getting started</h2>
      <p>
        A workspace needs a name, a logo and at least one project before you
        invite anyone into it.
      </p>

      <h2 id="island-members" class="text-base font-semibold text-foreground">Invite your colleagues</h2>
      <p>
        Invite colleagues by email. They get a link, create a profile and appear
        among the members as soon as they accept.
      </p>
      <h3 id="island-roles" class="font-semibold text-foreground">Assign roles</h3>
      <p>
        Admins manage members and settings, members work on projects. You can
        change a role at any time.
      </p>

      <h2 id="island-integrations" class="text-base font-semibold text-foreground">Connect integrations</h2>
      <p>
        Connect your calendar and chat so meetings and notifications show up
        where your colleagues already are.
      </p>

      <h2 id="island-billing" class="text-base font-semibold text-foreground">Set up billing</h2>
      <p>
        Pick a plan, add a payment method and a billing email. Invoices are
        sent there after every payment.
      </p>
      <div class="h-40" />
    </article>

    <!-- Fixed to the right edge of the screen -->
    <UiTocIsland :headings="headings" :offset="100" />
  </div>
</template>
