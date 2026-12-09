<script setup lang="ts">
import { UiCodeBlock, UiCodeBlockGroup } from "@rosalana/ui";

const route = `Route::post('/projects/{project}/archive', ArchiveProject::class)
    ->middleware('can:update,project');`;

const action = `final class ArchiveProject
{
    public function __invoke(Project $project): RedirectResponse
    {
        $project->archive();

        // Redirect back with a success message
        return back()->with('success', 'Project archived');
    }
}`;

const install = `npm install @rosalana/ui`;
</script>

<template>
  <UiCodeBlockGroup class="w-full max-w-xl" default-value="routes/web.php">
    <UiCodeBlock :code="route" language="php" filename="routes/web.php" />
    <UiCodeBlock :code="action" language="php" filename="ArchiveProject.php" />
    <UiCodeBlock :code="install" language="bash" value="install" label="Install" />
  </UiCodeBlockGroup>
</template>
