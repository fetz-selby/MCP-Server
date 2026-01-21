import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
const server = new McpServer({
    name: "my-mcp-server",
    version: "1.0.0",
    description: "My MCP Server",
});
server.registerTool("add", {
    title: "Add",
    description: "Add two numbers",
    inputSchema: z.object({
        a: z.number().describe("The first number"),
        b: z.number().describe("The second number"),
    }),
}, async ({ a, b }) => {
    return { content: [{ type: "text", text: String(a + b) }] };
});
const transport = new StdioServerTransport();
await server.connect(transport);
//# sourceMappingURL=mcp.js.map