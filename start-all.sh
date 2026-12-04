#!/usr/bin/env bash
# HARNESS: starts Mastra + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8630 Copilot Runtime (backend/server.runtime.ts; doc: 8200). The Mastra agents (backend/src/mastra) are
#        embedded with MastraAgent.getLocalAgents, as the Shared State and Sub-agents pages require; one
#        CopilotRuntime per path prefix. No separate `mastra dev` server.
#   8631 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), quickstart route only, via its PORT override
#   5220 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), backend/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && PORT=8630 npx tsx server.runtime.ts > ../logs/runtime-8630.log 2>&1) &
cd my-copilot-app
(PORT=8631 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8631.log 2>&1) &
(npm run dev > ../logs/vite-5220.log 2>&1) &
wait
