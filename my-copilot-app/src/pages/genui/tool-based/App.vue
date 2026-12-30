<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8730 (backend/server.runtime.ts), "default" = the Mastra quickstart agent (myAgent). -->
  <CopilotKitProvider runtime-url="http://localhost:8730/api/copilotkit">
    <AgentExperience />
  </CopilotKitProvider>
</template>
