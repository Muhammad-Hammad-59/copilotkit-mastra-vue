# Findings: CopilotKit docs, Mastra + Vue

Open doc defects for https://docs.copilotkit.ai/vue/mastra (Vue 3 + Vite frontend, Mastra agents in a TypeScript Copilot Runtime), built verbatim in this harness; page statuses from the team status doc (Mastra → Vue Guides), not probes.
Stack: @copilotkit/vue 1.91.0, @copilotkit/runtime 1.91.0, @ag-ui/mastra 2.1.0, @mastra/core 1.87.0, @mastra/memory 1.42.0, @mastra/libsql 1.33.0, @ai-sdk/openai 4; Node 26.13.1, npm 11.20.0; Microsoft Windows 10 Home. Docs: https://docs.copilotkit.ai/vue/mastra (snapshot 2026-12-04).

## Dev blockers

### [Shared State](https://docs.copilotkit.ai/vue/mastra/shared-state)
**#1 The Vue UI and the page's Mastra agent don't share a state shape, and the agent's helpers are never shown.**
- **Doc:** the Vue `SharedWorkspace.vue` writes `preferences: { ...previous.preferences, tone }` with `setTone('concise')`; the Mastra schema is `tone: z.enum(["formal", "casual", "playful"])`. The agent uses `url: WORKING_MEMORY_DB_URL` and the `set_notes` tool calls `writeNotesToWorkingMemory(executionContext, notes)` ("the demo's helper in `src/mastra/tools/working-memory.ts`"); neither is shown on the page.
- **Result:** team status doc: ❌ Not working. **Confirmed by harness:** the agent only builds with `ADDED:` stand-ins (`backend/src/mastra/tools/shared-state-notes.ts`, `WORKING_MEMORY_DB_URL = ":memory:"`).

### [Render agent state in your app](https://docs.copilotkit.ai/vue/mastra/shared-state/rendering-in-app)
**#2 No agent writes the canvas's `items`.**
- **Doc:** "Ask the agent to mark the prototype item as done. The item's `data-done` changes to `true` on the canvas". The page shows only the Vue canvas and says it uses "the same agent" as Shared State, whose only tool `set_notes` writes `notes`.
- **Result:** team status doc: ❌ Not working; nothing on either page lets the agent change `items`.

### [Agent Read-Only Context](https://docs.copilotkit.ai/vue/mastra/shared-state/agent-readonly)
**#3 The agent does not use the read-only context.**
- **Doc:** `useAgentContext({ description: "Active workspace", value: workspaceId })`, "Sent to the agent with every run."
- **Result:** team status doc: ❌ Not working.

## Minor notes

- **#4** Quickstart: only registers `BuiltInAgent`; no Mastra agent or `MastraAgent` wiring on the page (the callout sends Mastra readers to "your framework's quickstart", which is this page). Team doc: ✅.
- **#5** Tool Call Rendering: `weatherTool` calls `getWeatherImpl(location)`, never defined; no agent carrying the tool is shown; `WeatherToolCard` reads `parameters.city` while the tool's argument is `location`.
- **#6** Governed Action Approval UI: repeated approval requests eventually end with the Reject button (team doc); no agent is shown and `executeSideEffect` is never defined.
- **#7** Sub-agents: "Rendering a live delegation log" has no Vue code; `subagentsSupervisorAgent` and `@/mastra/_header_forwarding` are never shown. Team doc: working.
- **#8** HITL Overview: the Mastra `useInterrupt` example is React (`app/page.tsx`, JSX) on the Vue page.
- **#9** All pages: `runtime-url="/api/copilotkit"` 404s on Vite (no proxy or runtime on the Vite port is shown).
- **#10** Prebuilt Components / Threads Drawer / Headless Threads: `agent-id` "my-agent" / "support" that nothing registers; Headless Threads' `server.ts` uses `agent` and `verifyAppSession` without defining them.
- **#11** MCP Apps: `agents: { default: agent }` uses an undefined `agent`; the server URL is the `mcp.example.com` placeholder.
- **#12** Slots: two different snippets are both titled `SupportChat.vue`.

## Build-only
