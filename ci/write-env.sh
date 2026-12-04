#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# CPK_INTELLIGENCE_API_KEY reaches the threads runtime (backend/server.runtime.ts) as a job env var.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the Mastra agents will fail"
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > backend/.env
