// useInterrupt / HITL Overview pages, src/agent/interrupt-agent.ts: the page shows the schedule_meeting tool
// only; ResumeEnvelope, readResume, the imports and the agent that mounts the tool are never shown (FINDINGS.md #6).
import { Agent, tool } from "@strands-agents/sdk"; // ADDED
import { OpenAIModel } from "@strands-agents/sdk/models/openai"; // ADDED
import { StrandsAgent } from "@ag-ui/aws-strands"; // ADDED
import { z } from "zod"; // ADDED

// ADDED: never defined on the page. Shapes from the page's prose: the TS adapter passes the client payload
// through untouched and cancels with { status: "cancelled" }; the Python adapter wraps { response: ... } and
// cancels with { cancelled: true }; the Vue picker resolves { chosen_label, chosen_time } or { cancelled: true }.
type Choice = { chosen_label?: string | undefined; chosen_time?: string | undefined };
type ResumeEnvelope = Choice & { response?: unknown; status?: string; cancelled?: boolean };
function readResume(answer: unknown): { choice: Choice; cancelled: boolean } {
  let a: unknown = answer;
  if (typeof a === "string") {
    try { a = JSON.parse(a); } catch { a = {}; }
  }
  const env = (a && typeof a === "object" ? a : {}) as ResumeEnvelope;
  const inner = (env.response && typeof env.response === "object" ? env.response : env) as ResumeEnvelope;
  const cancelled = env.status === "cancelled" || env.cancelled === true || inner.cancelled === true;
  return { choice: { chosen_label: inner.chosen_label, chosen_time: inner.chosen_time }, cancelled };
}

// --- doc ("Pause a tool with Strands' native interrupt", src/agent/interrupt-agent.ts), verbatim ---
export const scheduleMeeting = tool({
  name: "schedule_meeting",
  description:
    "Ask the user to pick a meeting time, then confirm what was scheduled.",
  inputSchema: z.object({
    topic: z.string().describe("Short description of the meeting purpose."),
    attendee: z.string().optional().describe("Who the meeting is with."),
  }),
  callback: ({ topic, attendee }, context) => {
    // Typed optional by the SDK, so this is checked rather than asserted: with
    // no context there is nothing to pause on, and pretending otherwise would
    // schedule a meeting the user never saw.
    if (!context) {
      throw new Error("schedule_meeting needs a tool context to pause on");
    }

    // `attendee` is optional and the reason has to be JSON, which has no
    // `undefined`, so it is omitted rather than sent as undefined.
    const answer = context.interrupt<ResumeEnvelope>({
      name: "schedule_meeting",
      reason: attendee === undefined ? { topic } : { topic, attendee },
    });

    // Three cancel shapes reach here: each bridge's own sentinel for a
    // cancelled resume entry, and the picker's Cancel button, which resolves
    // with a `cancelled` flag inside the payload.
    const { choice, cancelled } = readResume(answer);
    if (cancelled) {
      return `User cancelled. Meeting NOT scheduled: ${topic}`;
    }

    const label = choice.chosen_label || choice.chosen_time;
    return label
      ? `Meeting scheduled for ${label}: ${topic}`
      : `User did not pick a time. Meeting NOT scheduled: ${topic}`;
  },
});
// --- end doc ---

// ADDED: "This showcase mounts a dedicated interrupt agent" (never shown); model as in the React quickstart.
export async function buildInterruptAgent(): Promise<StrandsAgent> {
  const agent = new Agent({
    model: new OpenAIModel({ apiKey: process.env.OPENAI_API_KEY ?? "", modelId: "gpt-6-luna" }),
    systemPrompt:
      "You are a helpful AI assistant. When the user wants to book, schedule or prepare a meeting, call, or action, " +
      "call schedule_meeting with a short topic.",
    tools: [scheduleMeeting],
  });
  await agent.initialize();
  return new StrandsAgent({ agent, name: "strands_agent" });
}
