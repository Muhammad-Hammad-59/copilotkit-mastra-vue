# Mastra + vue harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Mastra (vue): https://docs.copilotkit.ai/vue/mastra. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **5220**: frontend (Vite; doc: 5173)
  - **8630**: Copilot Runtime (backend/server.runtime.ts; doc: 8200): the Mastra agents embedded with MastraAgent.getLocalAgents, one CopilotRuntime per path prefix
  - **8631**: the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), quickstart route only
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- The doc's ports 5173 / 8200 are overridden. The Mastra agents run inside the runtime process (getLocalAgents): the Shared State page says working memory does not cross getRemoteAgents, so no `mastra dev` server.
- Page statuses come from the team status doc (2-shared/team-doc, Mastra → Vue Guides), not probes.
- Env files: `backend/.env` (`OPENAI_API_KEY`), `backend/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`, threads pages).
- `vite` dev never type-checks: `vue-tsc` / `vite build` errors are build-only findings.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
