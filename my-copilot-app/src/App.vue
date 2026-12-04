<script setup lang="ts">
// HARNESS: one Vite app, one root per doc page, chosen by path (the docs' main.ts mounts ./App.vue).
// A page whose import is broken only breaks its own route.
import { defineAsyncComponent } from "vue";
import QuickstartApp from "./pages/QuickstartApp.vue";
const page = (l: () => Promise<any>) => defineAsyncComponent(l);
const routes: Record<string, unknown> = {
  "/": QuickstartApp,
  "/quickstart": QuickstartApp,
  // chat pages
  "/prebuilt-components": page(() => import("./pages/PrebuiltComponentsApp.vue")),
  "/slots": page(() => import("./pages/SlotsApp.vue")),
  "/headless-ui": page(() => import("./pages/HeadlessUiApp.vue")),
  "/threads-drawer": page(() => import("./pages/ThreadsDrawerApp.vue")),
  "/headless-threads": page(() => import("./pages/HeadlessThreadsApp.vue")),
  "/inspector": page(() => import("./pages/InspectorApp.vue")),
  // generative UI pages
  "/frontend-tools": page(() => import("./pages/FrontendToolsApp.vue")),
  "/tool-based": page(() => import("./pages/ToolBasedApp.vue")),
  "/tool-rendering": page(() => import("./pages/ToolRenderingApp.vue")),
  "/mcp-apps": page(() => import("./pages/McpAppsApp.vue")),
  // interactivity pages
  "/shared-state": page(() => import("./pages/SharedStateApp.vue")),
  "/shared-state-rendering": page(() => import("./pages/RenderingInAppApp.vue")),
  "/shared-state-readonly": page(() => import("./pages/AgentReadonlyApp.vue")),
  "/hitl": page(() => import("./pages/HitlApp.vue")),
  "/governed-actions": page(() => import("./pages/GovernedActionsApp.vue")),
  "/subagents": page(() => import("./pages/SubagentsApp.vue")),
};
const Root = routes[location.pathname.replace(/\/$/, "") || "/"] ?? QuickstartApp;
</script>
<template><component :is="Root" /></template>
