<script setup lang="ts">
import {
  UiButton,
  UiDialog,
  UiDialogClose,
  UiDialogContent,
  UiDialogDescription,
  UiDialogFooter,
  UiDialogHeader,
  UiDialogTitle,
  UiDialogTrigger,
} from "@rosalana/ui";
</script>

<template>
  <UiDialog>
    <UiDialogTrigger as-child>
      <UiButton variant="outline">What's new</UiButton>
    </UiDialogTrigger>
    <UiDialogContent hide-close-button>
      <UiDialogHeader>
        <UiDialogTitle>Recurring invoices are here</UiDialogTitle>
        <UiDialogDescription>
          Invoices for your regular customers now go out on their own every month.
        </UiDialogDescription>
      </UiDialogHeader>
      <UiDialogFooter>
        <UiDialogClose as-child>
          <UiButton>Nice</UiButton>
        </UiDialogClose>
      </UiDialogFooter>
    </UiDialogContent>
  </UiDialog>
</template>
