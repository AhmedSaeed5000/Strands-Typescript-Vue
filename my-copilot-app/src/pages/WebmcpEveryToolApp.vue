<script setup lang="ts">
// ADDED: WebMCP page, "Expose every tool": the doc's App.vue fragment on its own route.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import OrderSearch from "../components/interact/webmcp/OrderSearch.vue";
import DeleteOrder from "../components/interact/webmcp/DeleteOrder.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8140; the doc's <RouterView /> -> the page's two tools (no router here) -->
  <CopilotKitProvider runtime-url="http://localhost:8140/api/copilotkit" :defaultWebMCPTools="true">
    <OrderSearch />
    <DeleteOrder />
    <p>defaultWebMCPTools: searchOrders exposed, deleteOrder kept for the agent</p>
  </CopilotKitProvider>
</template>
