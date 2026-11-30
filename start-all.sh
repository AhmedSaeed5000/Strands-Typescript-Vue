#!/usr/bin/env bash
# HARNESS: starts AWS Strands (TypeScript) + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8141 Strands agent for the guide pages (backend/main.ts, the React quickstart's main.ts; doc: 8000.
#        The Vue quickstart shows no Strands agent, FINDINGS.md #1)
#   8144 generative-UI page agents (backend/genui.ts: /tool-rendering)
#   8146 interactivity page agents (backend/interact.ts: /shared-state, /interrupt, /subagents)
#   8140 runtime (my-copilot-app/server.strands.ts; doc: 8200), one runtime per path prefix
#   8145 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5140 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && PORT=8141 npx tsx --env-file=.env main.ts > ../logs/agent-8141.log 2>&1) &
# ── PAGE AGENTS: one line per page backend
(cd backend && PORT=8144 npx tsx --env-file=.env genui.ts > ../logs/agent-8144.log 2>&1) &  # genui pages: tool-rendering
(cd backend && PORT=8146 npx tsx --env-file=.env interact.ts > ../logs/agent-8146.log 2>&1) &  # interact pages: shared-state, interrupts, subagents
# ── END PAGE AGENTS
cd my-copilot-app
(PORT=8140 npx tsx server.strands.ts > ../logs/runtime-8140.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8145 via the doc's PORT override;
# the doc's `export OPENAI_API_KEY=...` comes from backend/.env
(PORT=8145 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8145.log 2>&1) &
(npm run dev > ../logs/vite-5140.log 2>&1) &
wait
