<script setup lang="ts">
import {
  UiBreadcrumb,
  UiBreadcrumbItem,
  UiBreadcrumbLink,
  UiBreadcrumbList,
  UiBreadcrumbPage,
  UiBreadcrumbSeparator,
  UiIcon,
} from "@rosalana/ui";
</script>

<template>
  <UiBreadcrumb>
    <UiBreadcrumbList>
      <UiBreadcrumbItem>
        <UiBreadcrumbLink href="#">
          <UiIcon name="lucide:house" />
          Home
        </UiBreadcrumbLink>
      </UiBreadcrumbItem>
      <UiBreadcrumbSeparator>/</UiBreadcrumbSeparator>
      <UiBreadcrumbItem>
        <UiBreadcrumbLink href="#">
          <UiIcon name="lucide:folder" />
          Documents
        </UiBreadcrumbLink>
      </UiBreadcrumbItem>
      <UiBreadcrumbSeparator>/</UiBreadcrumbSeparator>
      <UiBreadcrumbItem>
        <UiBreadcrumbPage>
          <UiIcon name="lucide:file-text" />
          Q1 report.pdf
        </UiBreadcrumbPage>
      </UiBreadcrumbItem>
    </UiBreadcrumbList>
  </UiBreadcrumb>
</template>
