<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessInterruptPanel from "./components/HeadlessInterruptPanel.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8140 /interrupt (doc: /api/copilotkit); it registers "interrupt-headless" -> backend/interact.ts /interrupt (8146). The page shows no agent of its own: the useInterrupt page's schedule_meeting interrupt agent stands in -->
  <CopilotKitProvider runtime-url="http://localhost:8140/interrupt/api/copilotkit">
    <HeadlessInterruptPanel />
  </CopilotKitProvider>
</template>
