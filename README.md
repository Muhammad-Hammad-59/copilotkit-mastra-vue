# CopilotKit docs QA harness: Mastra + Vue

Docs under test: https://docs.copilotkit.ai/vue/mastra. One route per doc page, doc code verbatim (harness edits marked `ADDED:` / `CHANGED:`), one clip per working page. Page statuses and findings: `assignment.json`, `FINDINGS.md`.

| Port | What |
|---|---|
| 5220 | Vite (`my-copilot-app/`, one root per doc page in `src/App.vue`; doc: 5173) |
| 8630 | Copilot Runtime (`backend/server.runtime.ts`; doc: 8200): the Mastra agents of `backend/src/mastra`, embedded with `MastraAgent.getLocalAgents`, one CopilotRuntime per path prefix |
| 8631 | The Vue quickstart's own `my-copilot-app/server.ts` (BuiltInAgent), quickstart route only |

Setup: `npm install` in `my-copilot-app/`, `backend/` and `autorecorder/`; keys in `backend/.env` and `backend/.env.intelligence` (names in `.env.example`); then `bash start-all.sh`.
