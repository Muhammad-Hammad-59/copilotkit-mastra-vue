<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8630, /tool-rendering prefix = weatherAgent with the page's get_weather tool (backend/src/mastra). -->
  <CopilotKitProvider runtime-url="http://localhost:8630/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
