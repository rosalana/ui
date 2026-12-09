<script setup lang="ts">
import { UiAlert, UiAlertDescription, UiAlertTitle } from "@rosalana/ui";
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <UiAlert>
      <UiAlertTitle>Welcome to your workspace</UiAlertTitle>
      <UiAlertDescription>Your free trial runs until March 14.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="info">
      <UiAlertTitle>Maintenance scheduled</UiAlertTitle>
      <UiAlertDescription>The app will be unavailable on Saturday from 2:00 to 3:00.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="success">
      <UiAlertTitle>Invitation sent</UiAlertTitle>
      <UiAlertDescription>Jana will get an e-mail with a link to join the workspace.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="warning">
      <UiAlertTitle>Storage almost full</UiAlertTitle>
      <UiAlertDescription>You have used 90% of your storage. Upgrade to keep uploading files.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="danger">
      <UiAlertTitle>Payment failed</UiAlertTitle>
      <UiAlertDescription>Your last invoice was not paid. Check your card and try again.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="destructive">
      <UiAlertTitle>Project deleted</UiAlertTitle>
      <UiAlertDescription>All its documents and tasks were removed and can't be restored.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="outline">
      <UiAlertTitle>Tip</UiAlertTitle>
      <UiAlertDescription>Press ⌘K to search across all your projects.</UiAlertDescription>
    </UiAlert>
  </div>
</template>
