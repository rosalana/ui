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
    filename: "TournamentCard.vue",
    code: `<script setup lang="ts">
import { computed } from "vue";
import { UiBadge, UiCard } from "@rosalana/ui";

const props = defineProps<{ name: string; teams: number; live?: boolean }>();
const label = computed(() => \`\${props.teams} teams\`);
<\/script>

<template>
  <UiCard class="p-4">
    <h3>{{ name }}</h3>
    <p>Signed up: {{ label }}</p>
    <UiBadge v-if="live" variant="success">Live</UiBadge>
  </UiCard>
</template>`,
  },
  {
    language: "ts",
    label: "TypeScript",
    filename: "bracket.ts",
    code: `export interface Match {
  id: number;
  home: string;
  away: string | null;
}

// Pairs the teams for the first round, odd teams get a bye
export function firstRound(teams: string[]): Match[] {
  const matches: Match[] = [];
  for (let i = 0; i < teams.length; i += 2) {
    matches.push({ id: i / 2 + 1, home: teams[i], away: teams[i + 1] ?? null });
  }
  return matches;
}`,
  },
  {
    language: "php",
    label: "PHP",
    filename: "Tournament.php",
    code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Tournament extends Model
{
    protected $fillable = ['name', 'teams', 'starts_at'];

    public function start(): void
    {
        // A tournament can start only once
        if ($this->started_at !== null) {
            throw new \\LogicException('Already started');
        }

        $this->update(['started_at' => now()]);
    }
}`,
  },
  {
    language: "blade",
    label: "Blade",
    filename: "show.blade.php",
    code: `<x-layout :title="$tournament->name">
    <h1>{{ $tournament->name }}</h1>

    @foreach ($tournament->teams as $team)
        <p class="team">{{ $team->name }} ({{ $team->players_count }} players)</p>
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
    <title>Spring Cup</title>
  </head>
  <body>
    <!-- Filled in by the app -->
    <main id="app" class="bracket">Loading the bracket…</main>
    <script type="module" src="/app.js"><\/script>
  </body>
</html>`,
  },
  {
    language: "css",
    label: "CSS",
    filename: "bracket.css",
    code: `.bracket {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;
}

/* The winner stands out */
.match[data-winner="true"] {
  color: var(--color-primary);
  font-weight: 600;
}`,
  },
  {
    language: "json",
    label: "JSON",
    filename: "tournament.json",
    code: `{
  "name": "Spring Cup",
  "teams": 8,
  "public": true,
  "prize": null,
  "rounds": ["quarterfinal", "semifinal", "final"]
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
    filename: "standings.sql",
    code: `-- Points per team, three for a win
SELECT teams.name, SUM(CASE WHEN matches.winner_id = teams.id THEN 3 ELSE 0 END) AS points
FROM teams
LEFT JOIN matches ON matches.winner_id = teams.id
WHERE teams.tournament_id = 42
GROUP BY teams.name
ORDER BY points DESC
LIMIT 10;`,
  },
  {
    language: "python",
    label: "Python",
    filename: "seeding.py",
    code: `from dataclasses import dataclass


@dataclass
class Team:
    name: str
    rating: int = 1000


def seed(teams: list[Team]) -> list[Team]:
    """Strongest teams first."""
    return sorted(teams, key=lambda team: team.rating, reverse=True)`,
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
    code: `# Spring Cup

Tournament management for **amateur leagues**.

- Sign up teams with \`php artisan teams:import\`
- Read the [rules](https://example.com/rules)`,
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
