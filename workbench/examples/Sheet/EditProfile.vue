<script setup lang="ts">
import { ref } from "vue";
import {
  UiAvatar,
  UiAvatarFallback,
  UiButton,
  UiIcon,
  UiInput,
  UiLabel,
  UiSheet,
  UiSheetClose,
  UiSheetContent,
  UiSheetDescription,
  UiSheetFooter,
  UiSheetHeader,
  UiSheetTitle,
  UiSheetTrigger,
  UiSwitch,
  UiTextarea,
} from "@rosalana/ui";

const open = ref(false);
const saving = ref(false);
const name = ref("Marta Kovářová");
const email = ref("marta@nightowls.club");
const bio = ref("I organize tournaments and break the bracket on purpose.");
const publicProfile = ref(true);
const reminders = ref(true);

// Simulated request: a real app would post the form and close the sheet in onSuccess.
function save() {
  saving.value = true;
  setTimeout(() => {
    saving.value = false;
    open.value = false;
  }, 800);
}
</script>

<template>
  <UiSheet v-model:open="open">
    <UiSheetTrigger as-child>
      <UiButton>
        <UiIcon name="lucide:user-pen" />
        Edit profile
      </UiButton>
    </UiSheetTrigger>
    <UiSheetContent>
      <UiSheetHeader>
        <UiSheetTitle>Edit profile</UiSheetTitle>
        <UiSheetDescription>Other organizers see this on your public page.</UiSheetDescription>
      </UiSheetHeader>

      <div class="flex items-center gap-4 rounded-xl border p-4">
        <UiAvatar size="lg">
          <UiAvatarFallback :name="name" />
        </UiAvatar>
        <div class="min-w-0 flex-1">
          <p class="truncate font-medium">{{ name || "No name" }}</p>
          <p class="truncate text-sm text-theme">{{ email }}</p>
        </div>
      </div>

      <div class="space-y-1.5">
        <UiLabel for="profile-name">Name</UiLabel>
        <UiInput id="profile-name" v-model="name" />
      </div>
      <div class="space-y-1.5">
        <UiLabel for="profile-email">Email</UiLabel>
        <UiInput id="profile-email" v-model="email" type="email" />
      </div>
      <div class="space-y-1.5">
        <UiLabel for="profile-bio">About</UiLabel>
        <UiTextarea id="profile-bio" v-model="bio" />
      </div>

      <div class="flex items-center justify-between gap-4">
        <div class="grid gap-1">
          <UiLabel for="profile-public">Public profile</UiLabel>
          <p class="text-sm text-theme">Anyone can find you by name.</p>
        </div>
        <UiSwitch id="profile-public" v-model="publicProfile" />
      </div>
      <div class="flex items-center justify-between gap-4">
        <div class="grid gap-1">
          <UiLabel for="profile-reminders">Match reminders</UiLabel>
          <p class="text-sm text-theme">An email the day before every match.</p>
        </div>
        <UiSwitch id="profile-reminders" v-model="reminders" />
      </div>

      <UiSheetFooter>
        <UiSheetClose as-child>
          <UiButton variant="outline">Cancel</UiButton>
        </UiSheetClose>
        <UiButton :loading="saving" :disabled="!name.trim()" @click="save">Save changes</UiButton>
      </UiSheetFooter>
    </UiSheetContent>
  </UiSheet>
</template>
