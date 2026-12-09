<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import {
  UiIcon,
  UiNavigationMenu,
  UiNavigationMenuContent,
  UiNavigationMenuItem,
  UiNavigationMenuLink,
  UiNavigationMenuList,
  UiNavigationMenuTrigger,
} from "@rosalana/ui";

const sections = [
  { title: "Projects", text: "Boards, tasks and deadlines.", icon: "lucide:folder-kanban", href: "/projects" },
  { title: "Team", text: "Members, invites and roles.", icon: "lucide:users", href: "/team" },
  { title: "Reports", text: "Usage, revenue and exports.", icon: "lucide:chart-column", href: "/reports" },
];
</script>

<template>
  <div class="flex justify-center">
    <UiNavigationMenu>
      <UiNavigationMenuList>
        <UiNavigationMenuItem>
          <UiNavigationMenuTrigger>Workspace</UiNavigationMenuTrigger>
          <UiNavigationMenuContent>
            <ul class="grid w-72 gap-1 p-2">
              <li v-for="section in sections" :key="section.href">
                <UiNavigationMenuLink as-child>
                  <Link :href="section.href" class="flex items-start gap-3">
                    <UiIcon :name="section.icon" class="mt-0.5 size-5 shrink-0" />
                    <span class="grid gap-1">
                      <span class="font-medium">{{ section.title }}</span>
                      <span class="text-theme">{{ section.text }}</span>
                    </span>
                  </Link>
                </UiNavigationMenuLink>
              </li>
            </ul>
          </UiNavigationMenuContent>
        </UiNavigationMenuItem>
        <UiNavigationMenuItem>
          <UiNavigationMenuLink as-child>
            <Link href="/pricing" class="h-9 px-4 py-2 font-medium">Pricing</Link>
          </UiNavigationMenuLink>
        </UiNavigationMenuItem>
        <UiNavigationMenuItem>
          <UiNavigationMenuLink as-child>
            <Link href="/help" class="h-9 px-4 py-2 font-medium">Help</Link>
          </UiNavigationMenuLink>
        </UiNavigationMenuItem>
      </UiNavigationMenuList>
    </UiNavigationMenu>
  </div>
</template>
