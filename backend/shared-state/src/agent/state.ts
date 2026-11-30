// Shared State page (https://docs.copilotkit.ai/vue/strands-typescript/shared-state), src/agent/state.ts.
// The page shows two excerpts of this file and none of its imports or helpers (FINDINGS.md #4).
import type { RunAgentInput } from "@ag-ui/core"; // ADDED: never imported on the page
import type { StatePayload, ToolCallContext } from "@ag-ui/aws-strands"; // ADDED: never imported on the page

// ADDED: formatPreferencesBlock is never shown; stand-in that renders the UI's preferences object as text.
function formatPreferencesBlock(preferences: unknown): string | null {
  if (!preferences || typeof preferences !== "object") return null;
  const entries = Object.entries(preferences as Record<string, unknown>).filter(([, v]) => v != null && v !== "");
  return entries.length ? entries.map(([k, v]) => `- ${k}: ${String(v)}`).join("\n") : null;
}

// ADDED: parseToolInput is only described ("parses the call's input when it arrives as a JSON string").
function parseToolInput(raw: unknown): unknown {
  if (typeof raw !== "string") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// --- doc ("Copy UI state into the request context", src/agent/state.ts), verbatim ---
export function withStateContext(inputData: RunAgentInput): RunAgentInput {
  const state =
    inputData.state && typeof inputData.state === "object"
      ? (inputData.state as Record<string, unknown>)
      : {};
  const context = [...inputData.context];
  const preferences = formatPreferencesBlock(state.preferences);
  if (preferences) {
    context.push({
      description: "Current user preferences",
      value: preferences,
    });
  }
  if ("todos" in state) {
    context.push({
      description: "Current sales pipeline",
      value: JSON.stringify(state.todos, null, 2),
    });
  }
  return { ...inputData, context };
}
// --- end doc ---

// --- doc ("Send agent writes back to the UI", src/agent/state.ts), verbatim ---
export async function notesStateFromArgs(
  ctx: ToolCallContext,
): Promise<StatePayload | null> {
  const input = parseToolInput(ctx.toolInput);
  let notes: unknown;
  if (input && typeof input === "object" && !Array.isArray(input)) {
    notes = (input as Record<string, unknown>).notes;
  } else if (Array.isArray(input)) {
    notes = input;
  }
  if (!Array.isArray(notes)) return null;
  return { notes: notes.map((n) => String(n)) };
}
// --- end doc ---
