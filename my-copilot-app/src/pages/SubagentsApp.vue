<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the Sub-Agents page shows no frontend code at all ("Rendering a live delegation log" is empty); provider + chat from the quickstart.
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8630 /subagents (subagentsSupervisorAgent from the page, "subagents" alias) -->
  <CopilotKitProvider runtime-url="http://localhost:8630/subagents/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
