<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the Sub-Agents page shows no frontend code at all ("Rendering a live delegation log" is empty); provider + chat from the quickstart.
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8140 /subagents (backend/interact.ts /subagents, the page's Code-tab agent, on 8146) -->
  <CopilotKitProvider runtime-url="http://localhost:8140/subagents/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
