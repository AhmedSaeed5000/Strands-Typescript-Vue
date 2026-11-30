<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the HITL overview shows MeetingApproval.vue only ("Mount the registration component beneath CopilotKitProvider"); provider + chat from the quickstart.
import MeetingApproval from "../components/interact/hitl/MeetingApproval.vue";
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8140 (doc: /api/copilotkit). Pattern 1 needs no backend tool; the page keeps the pausing schedule_meeting tool off this agent ("Keep the pausing tool off a client-executed name"), so "default" = the quickstart agent on 8141 -->
  <CopilotKitProvider runtime-url="http://localhost:8140/api/copilotkit">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
