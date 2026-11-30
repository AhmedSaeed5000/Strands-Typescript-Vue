// React Strands quickstart (https://docs.copilotkit.ai/strands-typescript, "Use an existing agent", TypeScript tab),
// main.ts verbatim except the port. The Vue quickstart has no Strands agent at all (FINDINGS.md #1), so this is
// harness wiring: the agent for the guide pages, behind my-copilot-app/server.strands.ts (8140).
import { Agent } from "@strands-agents/sdk";
import { OpenAIModel } from "@strands-agents/sdk/models/openai";
import { StrandsAgent } from "@ag-ui/aws-strands";
import { createStrandsApp } from "@ag-ui/aws-strands/server";

// Setup your Strands agent
const model = new OpenAIModel({
  apiKey: process.env.OPENAI_API_KEY ?? "",
  modelId: "gpt-6-luna",
});

const agent = new Agent({
  model,
  systemPrompt: "You are a helpful AI assistant.",
});

await agent.initialize();

// Wrap with AG-UI integration
const aguiAgent = new StrandsAgent({
  agent,
  name: "strands_agent",
});

// Create the Express app
const app = await createStrandsApp(aguiAgent, { path: "/" });

const PORT = Number(process.env.PORT ?? 8141); // CHANGED: doc hardcodes app.listen(8000) with no override (QA-RULES §4)
app.listen(PORT, () => {
  console.log(`Agent listening on http://localhost:${PORT}`); // CHANGED: doc logs :8000
});
