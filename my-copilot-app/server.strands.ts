// HARNESS: the Vue quickstart (rendered) registers only a BuiltInAgent and never connects a Strands agent
// (FINDINGS.md #1). This is the Vue quickstart's server.ts (createCopilotNodeListener) with the React Strands
// quickstart's `new HttpAgent({ url: "http://localhost:8000" })` in place of BuiltInAgent (that page's runtime is a
// Next.js route handler, which can't run in Vite). One CopilotRuntime per path prefix:
//   /api/copilotkit            -> 8141 Strands quickstart agent (backend/main.ts, the React quickstart's main.ts)
//   /<page>/api/copilotkit     -> page agents on 8144 / 8146 (RUNTIMES below), chat pages in server.chat.ts
// Port 8140 (doc: 8200, QA-RULES §4).
import { createServer } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { chatListeners } from "./server.chat"; // HARNESS (chat pages): their runtimes, see server.chat.ts

const AGENT_URL = process.env.AGENT_URL ?? "http://localhost:8141/"; // CHANGED: doc http://localhost:8000 -> 8141

// HARNESS: extra CopilotRuntime options per prefix (the MCP Apps block from the docs).
function runtimeFor(url: string, extra: Record<string, unknown> = {}) {
  return new CopilotRuntime({
    ...extra,
    agents: {
      // CHANGED: the React quickstart registers "strands_agent"; the Vue chat surfaces use "default", so both.
      default: new HttpAgent({ url }),
      strands_agent: new HttpAgent({ url }),
      // CHANGED: Shared State uses agentId "workspace"; useInterrupt "gen-ui-interrupt", Headless Interrupts
      // "interrupt-headless". Each prefix only routes them to its own URL.
      workspace: new HttpAgent({ url }),
      "gen-ui-interrupt": new HttpAgent({ url }),
      "interrupt-headless": new HttpAgent({ url }),
    },
  });
}

// prefix -> agent URL.
const RUNTIMES: Record<string, string> = {
  "": AGENT_URL,
  // HARNESS (interact pages): page agents from backend/interact.ts on 8146
  "/shared-state": "http://localhost:8146/shared-state",
  "/interrupt": "http://localhost:8146/interrupt",
  "/subagents": "http://localhost:8146/subagents",
  // HARNESS (genui): Tool Rendering's get_weather agent from backend/genui.ts on 8144; MCP Apps on the quickstart agent
  "/tool-rendering": "http://localhost:8144/tool-rendering",
  "/mcp-apps": AGENT_URL,
};
const RUNTIME_OPTIONS: Record<string, Record<string, unknown>> = {};
// doc (MCP Apps, server.ts), the mcpApps block verbatim except the url. The doc's `agents: { default: agent }`
// uses an `agent` it never defines: the HttpAgent from runtimeFor() stands in.
RUNTIME_OPTIONS["/mcp-apps"] = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // CHANGED: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};

const listeners = Object.entries(RUNTIMES)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, url]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime: runtimeFor(url, RUNTIME_OPTIONS[prefix]),
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

listeners.unshift(...chatListeners); // HARNESS (chat pages): before the "" fallback

const port = Number(process.env.PORT ?? 8140);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
