// ADDED: the supervisor. The Sub-agents prose never shows it; its Code tab's agent.ts (the whole showcase agent)
// wires the delegation tools with `stateFromResult: makeSubagentStateFromResult(...)`, copied here for the three
// sub-agent tools only. Model as in the React quickstart.
import { Agent } from "@strands-agents/sdk";
import { OpenAIModel } from "@strands-agents/sdk/models/openai";
import { StrandsAgent } from "@ag-ui/aws-strands";
import type { StrandsAgentConfig } from "@ag-ui/aws-strands";
import { makeSubagentStateFromResult } from "./state.js";
import { critiqueAgent, researchAgent, writingAgent } from "./tools.js";

export async function buildSupervisorAgent(): Promise<StrandsAgent> {
  const config: StrandsAgentConfig = {
    toolBehaviors: {
      // Sub-agents — append a delegation entry carrying the actual output. (Code tab agent.ts)
      research_agent: { stateFromResult: makeSubagentStateFromResult("research_agent") },
      writing_agent: { stateFromResult: makeSubagentStateFromResult("writing_agent") },
      critique_agent: { stateFromResult: makeSubagentStateFromResult("critique_agent") },
    },
  };
  const agent = new Agent({
    model: new OpenAIModel({ apiKey: process.env.OPENAI_API_KEY ?? "", modelId: "gpt-6-luna" }),
    systemPrompt:
      "You are a supervisor. For writing requests, delegate: research_agent for facts, then writing_agent for a " +
      "draft, then critique_agent for a review. Then give the user the final result.",
    tools: [researchAgent, writingAgent, critiqueAgent],
  });
  await agent.initialize();
  return new StrandsAgent({ agent, name: "strands_agent", config });
}
