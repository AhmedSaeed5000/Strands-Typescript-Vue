# Findings: CopilotKit docs, AWS Strands (TypeScript) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/strands-typescript (Vue 3 + Vite frontend, Strands Agents TypeScript backend over `@ag-ui/aws-strands`), found by following each page verbatim in this harness. **No page has been probed (owner, 2026-11-30: film directly on CI).** Every entry below comes from reading the rendered docs and building the code; those marked *unconfirmed* are not yet confirmed by a run.
Stack: @copilotkit/vue 1.92.0, @copilotkit/runtime 1.92.0 (npm latest), @ag-ui/client 1.0.5, vue 3.5.47, vite 8.4.2; @strands-agents/sdk 1.27.0, @ag-ui/aws-strands 1.0.3, express 5.3.0, @modelcontextprotocol/sdk 1.32.2, openai 6.49.0 (harness-added, #15); Node 24, npm 11; Microsoft Windows 11 Pro. Docs: https://docs.copilotkit.ai/vue/strands-typescript (snapshot 2026-12-10).

## Dev blockers

### [Quickstart](https://docs.copilotkit.ai/vue/strands-typescript)
**#1 The Vue quickstart never connects a Strands agent.**
- **Doc:** the page (`/vue/strands-typescript`, the sidebar's Quickstart) is the generic Vue quickstart: `server.ts` registers `default: new BuiltInAgent({ model: "openai:gpt-6-luna", ... })`. Its callout says "Already have an agent? Do not use BuiltInAgent ... use your framework's quickstart for the runtime wiring so it registers your agent instead" (no link), but this page is that quickstart. No `@ag-ui/aws-strands`, `@strands-agents/sdk`, `HttpAgent` or Strands agent anywhere on it; its only backend link (Copilot Runtime) shows a Next.js route with `agents: { // your agents go here }`.
- **Result:** following the page gives a Vue chat that talks to CopilotKit's own BuiltInAgent, never to a Strands agent. **Confirmed by harness:** every other page runs on `my-copilot-app/server.strands.ts` (`HttpAgent` to `backend/main.ts`, the React quickstart's TypeScript `main.ts`: `StrandsAgent` + `createStrandsApp`), which a Vue reader would have to find and wire alone.
- **Result (team status document, 2026-12-09):** ✅ (AWS Strands Starter isn't published in the quickstart). Status set from the team's document; the page is filmed (not probed).

### [Shared State](https://docs.copilotkit.ai/vue/strands-typescript/shared-state)
**#4 The Strands agent is a set of showcase fragments: base class, tool and agent are never shown** *(from the docs; unconfirmed by a run)*.
- **Doc:** `export class ShowcaseStrandsAgent extends BoardStateStrandsAgent { ... }`; `toolBehaviors: { set_notes: { stateFromArgs: notesStateFromArgs } }`; `withStateContext` calls `formatPreferencesBlock(state.preferences)`; `notesStateFromArgs` calls `parseToolInput(...)`; "Pass `config` to `ShowcaseStrandsAgent` with your Strands `Agent`."
- **Result:** `BoardStateStrandsAgent`, `formatPreferencesBlock` and `parseToolInput` are never defined or imported, and the `set_notes` tool that writes the notes is never shown, nor the Strands `Agent` it belongs to. The file does not load as published. **Harness:** `backend/shared-state/src/agent/` stands in `StrandsAgent` for the base class and adds a `set_notes` tool and helpers (all `ADDED:`).
- **Result (team status document, 2026-12-09):** ✅ (Working). Status set from the team's document; the page is filmed (not probed).

### [Render agent state in your app](https://docs.copilotkit.ai/vue/strands-typescript/shared-state/rendering-in-app)
**#5 No agent on either page reads or writes the canvas's `items`** *(from the docs; unconfirmed by a run)*.
- **Doc:** "Ask the agent to mark the prototype item as done. The item's `data-done` changes to `true` on the canvas"; the page shows only the Vue canvas (`items: { id; label; done }[]`) and calls the agent "the same agent" as Shared State.
- **Result (expected):** the Shared State agent's `withStateContext` copies only `preferences` and `todos` into the model context and its only state tool is `set_notes` (writes `notes`), so the agent never sees `items` and cannot change `data-done`.

### [Sub-agents](https://docs.copilotkit.ai/vue/strands-typescript/multi-agent/subagents)
**#7 The delegation log, the page's main feature, has no Vue code.**
- **Doc:** subtitle "Decompose work across multiple specialized agents with a visible delegation log."; under "Rendering a live delegation log": "On the frontend, the delegation log is a reactive render of the `delegations` slot." (no code follows). The page's Code tab has the frontend only as React (`page.tsx`, `delegation-log.tsx`).
- **Result:** a Vue reader has nothing to render the log with. **Harness:** the backend is built (tools and `state.ts` verbatim, supervisor from the Code tab's `agent.ts`) and the route has a plain `CopilotChat`.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/vue/strands-typescript/human-in-the-loop/useInterrupt)
**#17 Error: readResume is not defined (persists in 1.90.2).**
- **Result (team status document, 2026-12-02 alignment):** ❌. Status set from the team's document (Flow A2); the page is not filmed.

### [Headless Interrupts](https://docs.copilotkit.ai/vue/strands-typescript/human-in-the-loop/headless)
**#18 The agent backend snippet is missing (persists in 1.90.2).**
- **Result (team status document, 2026-12-02 alignment):** ❌. Status set from the team's document (Flow A2); the page is not filmed.

## Minor notes

- **#2** All guide pages: `runtime-url="/api/copilotkit"` 404s on Vite (no proxy or runtime on the Vite origin is shown; the quickstart's runtime is on its own port).
- **#3** Prebuilt Components / Threads Drawer / Headless UI / Headless Threads: `agent-id` "my-agent" / "support" that no runtime on any page registers.
- **#6** useInterrupt / Headless Interrupts *(unconfirmed by a run)*: `interrupt-agent.ts` uses `ResumeEnvelope` and `readResume` (never shown; the cancel/answer shapes are only described), no imports, and "a dedicated interrupt agent" that is never shown; `gen-ui-interrupt` / `interrupt-headless` are never registered; Headless Interrupts shows no agent at all. `MeetingChat.vue`'s comment says "The LangGraph adapter sends the interrupt value as a JSON string".
- **#8** Slots: two different snippets are both titled `SupportChat.vue`.
- **#9** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them.
- **#10** Tool Rendering: `WeatherToolCard` reads `parameters.city`, the backend tool's argument is `location`; the tool snippet uses `tool`, `z` and `getWeatherImpl` with no imports or definition, and no agent is shown that mounts it.
- **#11** MCP Apps: `agents: { default: agent }` uses an undefined `agent`; the server URL is the `mcp.example.com` placeholder.
- **#12** Governed Actions: no agent shown; `handleApproval` calls `executeSideEffect`, never defined.
- **#13** WebMCP: `searchOrders()` and `deleteOrder()` (the reader's own app functions) are never defined; the opening and `deleteOrder` snippets show no imports.
- **#14** Shared State: "Streaming partial state updates" says "The sample below is the LangChain (Python) version." then "Not available for AWS Strands (TypeScript) yet"; its "State streaming" link lands back on Shared State.
- **#15** Sub-agents (minor part): `tools.ts` uses `OpenAI` (the `openai` package is in no install step), `AIMOCK_CONTEXT`, `ToolResultContext` / `StatePayload` with no imports; the prose talks about "the Built-in Agent example" and "the LangGraph excerpt above".

## Build-only

- **#16** Shared State / Sub-agents: with the React quickstart's own `npx tsc --init` config, `agent.ts`'s `import { notesStateFromArgs } from "./state"` (no `.js`) and `tools.ts`'s `content: systemPrompt` (`string | undefined`) fail `tsc`; `npx tsx` runs them.
