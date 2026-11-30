<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingChat from "./components/MeetingChat.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8140 /interrupt (doc: /api/copilotkit, no proxy or runtime shown); it registers "gen-ui-interrupt" -> backend/interact.ts /interrupt (8146), the page's schedule_meeting interrupt tool -->
  <CopilotKitProvider runtime-url="http://localhost:8140/interrupt/api/copilotkit">
    <MeetingChat />
  </CopilotKitProvider>
</template>
