<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiSwitch } from "@rosalana/ui";

const meetingReminders = ref(true);
const publicProfile = ref(false);
</script>

<template>
  <div class="grid w-full max-w-sm gap-5">
    <div class="flex items-center justify-between gap-4">
      <div class="grid gap-1">
        <UiLabel for="meeting-reminders">Meeting reminders</UiLabel>
        <p class="text-sm text-theme">
          {{ meetingReminders ? "We remind you 15 minutes before every meeting." : "Reminders are off." }}
        </p>
      </div>
      <UiSwitch id="meeting-reminders" v-model="meetingReminders" />
    </div>

    <div class="flex items-center justify-between gap-4">
      <div class="grid gap-1">
        <UiLabel for="public-profile">Public profile</UiLabel>
        <p class="text-sm text-theme">
          {{ publicProfile ? "Anyone can see your profile page." : "Only your workspace can see it." }}
        </p>
      </div>
      <UiSwitch id="public-profile" v-model="publicProfile" />
    </div>
  </div>
</template>
