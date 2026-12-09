<script setup lang="ts">
import { computed, ref } from "vue";
import {
  UiCodeBlock,
  UiLabel,
  UiSelect,
  UiSelectContent,
  UiSelectItem,
  UiSelectTrigger,
  UiSelectValue,
} from "@rosalana/ui";

const snippets = [
  {
    language: "vue",
    label: "Vue",
    filename: "ProjectCard.vue",
    code: `<script setup lang="ts">
import { computed } from "vue";
import { UiBadge, UiCard } from "@rosalana/ui";

const props = defineProps<{ name: string; members: number; archived?: boolean }>();
const label = computed(() => \`\${props.members} members\`);
<\/script>

<template>
  <UiCard class="p-4">
    <h3>{{ name }}</h3>
    <p>Shared with: {{ label }}</p>
    <UiBadge v-if="archived" variant="secondary">Archived</UiBadge>
  </UiCard>
</template>`,
  },
  {
    language: "ts",
    label: "TypeScript",
    filename: "invoices.ts",
    code: `export interface Invoice {
  id: number;
  amount: number;
  paidAt: string | null;
}

// Sums what is still open, paid invoices are skipped
export function outstanding(invoices: Invoice[]): number {
  let total = 0;
  for (let i = 0; i < invoices.length; i += 1) {
    total += invoices[i].paidAt === null ? invoices[i].amount : 0;
  }
  return total;
}`,
  },
  {
    language: "php",
    label: "PHP",
    filename: "Project.php",
    code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Project extends Model
{
    protected $fillable = ['name', 'visibility', 'due_at'];

    public function archive(): void
    {
        // A project can be archived only once
        if ($this->archived_at !== null) {
            throw new \\LogicException('Already archived');
        }

        $this->update(['archived_at' => now()]);
    }
}`,
  },
  {
    language: "blade",
    label: "Blade",
    filename: "show.blade.php",
    code: `<x-layout :title="$project->name">
    <h1>{{ $project->name }}</h1>

    @foreach ($project->members as $member)
        <p class="member">{{ $member->name }} ({{ $member->tasks_count }} tasks)</p>
    @endforeach
</x-layout>`,
  },
  {
    language: "html",
    label: "HTML",
    filename: "index.html",
    code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Acme Workspace</title>
  </head>
  <body>
    <!-- Filled in by the app -->
    <main id="app" class="dashboard">Loading the dashboard…</main>
    <script type="module" src="/app.js"><\/script>
  </body>
</html>`,
  },
  {
    language: "css",
    label: "CSS",
    filename: "dashboard.css",
    code: `.dashboard {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;
}

/* The selected card stands out */
.card[data-selected="true"] {
  color: var(--color-primary);
  font-weight: 600;
}`,
  },
  {
    language: "json",
    label: "JSON",
    filename: "project.json",
    code: `{
  "name": "Website redesign",
  "members": 8,
  "public": true,
  "archivedAt": null,
  "labels": ["design", "frontend", "content"]
}`,
  },
  {
    language: "bash",
    label: "Bash",
    filename: "deploy.sh",
    code: `#!/usr/bin/env bash
set -e

# Build the assets and migrate the database
npm ci && npm run build
php artisan migrate --force

echo "Deployed $(git rev-parse --short HEAD)"`,
  },
  {
    language: "sql",
    label: "SQL",
    filename: "revenue.sql",
    code: `-- Revenue per customer, paid invoices only
SELECT customers.name, SUM(CASE WHEN invoices.paid_at IS NOT NULL THEN invoices.amount ELSE 0 END) AS revenue
FROM customers
LEFT JOIN invoices ON invoices.customer_id = customers.id
WHERE customers.workspace_id = 42
GROUP BY customers.name
ORDER BY revenue DESC
LIMIT 10;`,
  },
  {
    language: "python",
    label: "Python",
    filename: "priority.py",
    code: `from dataclasses import dataclass


@dataclass
class Task:
    title: str
    priority: int = 0


def prioritize(tasks: list[Task]) -> list[Task]:
    """Most urgent tasks first."""
    return sorted(tasks, key=lambda task: task.priority, reverse=True)`,
  },
  {
    language: "yaml",
    label: "YAML",
    filename: "ci.yml",
    code: `name: Tests
on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: composer install --no-interaction
      - run: php artisan test --parallel`,
  },
  {
    language: "md",
    label: "Markdown",
    filename: "README.md",
    code: `# Acme Workspace

Project management for **small companies**.

- Import members with \`php artisan members:import\`
- Read the [guide](https://example.com/guide)`,
  },
];

const language = ref("vue");
const snippet = computed(() => snippets.find((item) => item.language === language.value)!);
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <div class="flex flex-col gap-1.5 self-start">
      <UiLabel for="code-language">Language</UiLabel>
      <UiSelect v-model="language">
        <UiSelectTrigger id="code-language" class="w-48">
          <UiSelectValue />
        </UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem v-for="item in snippets" :key="item.language" :value="item.language">
            {{ item.label }}
          </UiSelectItem>
        </UiSelectContent>
      </UiSelect>
    </div>
    <UiCodeBlock :code="snippet.code" :language="snippet.language" :filename="snippet.filename" />
  </div>
</template>
