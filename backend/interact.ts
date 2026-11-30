// ADDED: harness server for the interactivity page agents (8146), one path per page agent:
//   /shared-state  Shared State page's ShowcaseStrandsAgent (shared-state/src/agent/), also Render-in-app
//   /interrupt     useInterrupt page's schedule_meeting interrupt agent (interrupt/src/agent/), also Headless Interrupts
//   /subagents     Sub-agents page's supervisor + delegation tools (subagents/src/agent/)
import express from "express";
import { createStrandsApp } from "@ag-ui/aws-strands/server";
import { buildSharedStateAgent } from "./shared-state/src/agent/agent.js";
import { buildInterruptAgent } from "./interrupt/src/agent/interrupt-agent.js";
import { buildSupervisorAgent } from "./subagents/src/agent/agent.js";

const app = express();
app.get("/", (_req, res) => { res.send("ok"); }); // HARNESS: health check for start-all / CI
app.use(await createStrandsApp(await buildSharedStateAgent(), { path: "/shared-state" }));
app.use(await createStrandsApp(await buildInterruptAgent(), { path: "/interrupt" }));
app.use(await createStrandsApp(await buildSupervisorAgent(), { path: "/subagents" }));

const PORT = Number(process.env.PORT ?? 8146);
app.listen(PORT, () => console.log(`interact agents listening on http://localhost:${PORT}`));
