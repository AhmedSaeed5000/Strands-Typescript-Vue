// ADDED: imports and getWeatherImpl. The Tool Rendering page shows this tool alone (no imports, no
// getWeatherImpl, no agent that uses it); the harness agent around it is in backend/genui.ts.
import { tool } from "@strands-agents/sdk"; // ADDED
import { z } from "zod"; // ADDED

// ADDED: stand-in for the page's undefined getWeatherImpl (fixed sample data, no external API).
function getWeatherImpl(location: string) {
  return { location, temperature: 21, conditions: "Partly cloudy", humidity: 55 };
}

// --- doc (Tool Rendering, "The backend tool definition", src/agent/tools.ts), verbatim ---
export const getWeather = tool({
  name: "get_weather",
  description: "Get current weather for a location.",
  inputSchema: z.object({
    location: z.string().describe("The location to get weather for."),
  }),
  callback: ({ location }) => JSON.stringify(getWeatherImpl(location)),
});
// --- end doc ---
