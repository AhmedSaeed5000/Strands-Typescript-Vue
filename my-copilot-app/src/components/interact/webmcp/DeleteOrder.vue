<script setup lang="ts">
// ADDED: the imports and the script block around the doc's fragment.
import { z } from "zod";
import { useFrontendTool } from "@copilotkit/vue/v2";
// ADDED: deleteOrder() is never defined on the page; trivial stub.
const deleteOrder = async (orderId: string) => `Order ${orderId} deleted`;

useFrontendTool({
  name: "deleteOrder",
  description: "Delete one of the signed-in user's orders",
  parameters: z.object({ orderId: z.string() }),
  handler: async ({ orderId }) => deleteOrder(orderId),
  webmcp: false,
});
</script>
