// Shared State page, src/agent/agent.ts: the page's two excerpts of this file. It never shows the
// BoardStateStrandsAgent base class, the set_notes tool, the Strands Agent or how they are wired (FINDINGS.md #4).
import { Agent, tool } from "@strands-agents/sdk"; // ADDED
import { OpenAIModel } from "@strands-agents/sdk/models/openai"; // ADDED
import { z } from "zod"; // ADDED
import type { RunAgentInput } from "@ag-ui/core"; // ADDED
import { StrandsAgent } from "@ag-ui/aws-strands"; // ADDED
import { withStateContext } from "./state.js"; // ADDED

// --- doc ("Send agent writes back to the UI", src/agent/agent.ts), verbatim ---
import type { StrandsAgentConfig } from "@ag-ui/aws-strands";
import { notesStateFromArgs } from "./state"; // doc import verbatim: tsc (nodenext) wants ".js", tsx resolves it

const config: StrandsAgentConfig = {
  toolBehaviors: {
    // Shared State (Read + Write) — notes panel.
    set_notes: { stateFromArgs: notesStateFromArgs },
  },
};
// --- end doc ---

// ADDED: BoardStateStrandsAgent is never defined on the page (a showcase class); the adapter's StrandsAgent stands in.
const BoardStateStrandsAgent = StrandsAgent;

// --- doc ("Apply it before every run", src/agent/agent.ts), verbatim ---
export class ShowcaseStrandsAgent extends BoardStateStrandsAgent {
  override async *run(inputData: RunAgentInput) {
    // The adapter exposes context during model calls and restores history afterward.
    yield* super.run(withStateContext(inputData));
  }
}
// --- end doc ---

// ADDED: the page never shows the set_notes tool its toolBehaviors refers to; stand-in that takes the full notes list.
const setNotes = tool({
  name: "set_notes",
  description: "Replace the shared notes list shown in the user's UI. Pass the complete list every time.",
  inputSchema: z.object({ notes: z.array(z.string()).describe("The complete list of notes.") }),
  callback: ({ notes }) => `Saved ${notes.length} note(s).`,
});

// ADDED: "Pass `config` to `ShowcaseStrandsAgent` with your Strands `Agent`" (model as in the React quickstart).
export async function buildSharedStateAgent(): Promise<StrandsAgent> {
  const agent = new Agent({
    model: new OpenAIModel({ apiKey: process.env.OPENAI_API_KEY ?? "", modelId: "gpt-6-luna" }),
    systemPrompt:
      "You are a helpful AI assistant. Keep the user's notes with the set_notes tool. " +
      "If 'Current user preferences' context has a tone, answer in that tone.", // ADDED: the page says to explain copied state in the system prompt but gives no prompt
    tools: [setNotes],
  });
  await agent.initialize();
  return new ShowcaseStrandsAgent({ agent, name: "strands_agent", config });
}
