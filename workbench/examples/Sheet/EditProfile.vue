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
const name = ref("Jana Nováková");
const email = ref("jana@acme.com");
const bio = ref("Product designer, mostly working on onboarding.");
const publicProfile = ref(true);
const weeklySummary = ref(true);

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
        <UiSheetDescription>Your teammates see this on your profile.</UiSheetDescription>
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
          <p class="text-sm text-theme">Anyone in the workspace can find you.</p>
        </div>
        <UiSwitch id="profile-public" v-model="publicProfile" />
      </div>
      <div class="flex items-center justify-between gap-4">
        <div class="grid gap-1">
          <UiLabel for="profile-summary">Weekly summary</UiLabel>
          <p class="text-sm text-theme">An email with your activity every Monday.</p>
        </div>
        <UiSwitch id="profile-summary" v-model="weeklySummary" />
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
