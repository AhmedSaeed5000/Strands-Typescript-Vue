// ADDED: harness server for the generative-UI page agents (8144). The Tool Rendering page shows only the
// get_weather tool; the agent around it follows the React Strands quickstart's main.ts (same model, wrapper and
// createStrandsApp), mounted at /tool-rendering.
import express from "express";
import { Agent } from "@strands-agents/sdk";
import { OpenAIModel } from "@strands-agents/sdk/models/openai";
import { StrandsAgent } from "@ag-ui/aws-strands";
import { createStrandsApp } from "@ag-ui/aws-strands/server";
import { getWeather } from "./tool-rendering/src/agent/tools.js";

const model = () => new OpenAIModel({ apiKey: process.env.OPENAI_API_KEY ?? "", modelId: "gpt-6-luna" });

const toolRendering = new Agent({
  model: model(),
  systemPrompt: "You are a helpful AI assistant. Use get_weather when the user asks about the weather.",
  tools: [getWeather],
});
await toolRendering.initialize();

const app = express();
app.get("/", (_req, res) => { res.send("ok"); }); // HARNESS: health check for start-all / CI
app.use(await createStrandsApp(new StrandsAgent({ agent: toolRendering, name: "strands_agent" }), { path: "/tool-rendering" }));

const PORT = Number(process.env.PORT ?? 8144);
app.listen(PORT, () => console.log(`genui agents listening on http://localhost:${PORT}`));
