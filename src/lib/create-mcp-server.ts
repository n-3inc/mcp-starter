import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import type {
	McpContext,
	LazyToolType,
	McpToolHandlerType,
} from "@/types/mcp-tool.type"
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js"

/**
 * MCPサーバーを生成し、指定されたツールを登録して返す
 */
export async function createMcpServer(
	tools: LazyToolType[],
	mcpCtx: McpContext,
): Promise<McpServer> {
	const server = new McpServer({
		name: "MCP Starter",
		version: "0.0.1",
	})

	for (const tool of tools) {
		const callback: McpToolHandlerType = async (
			input,
			extra,
		): Promise<CallToolResult> => {
			try {
				const handler = await tool.load()
				return await handler.call(mcpCtx, input, extra)
			} catch (error) {
				return {
					content: [
						{
							type: "text",
							text: error instanceof Error ? error.message : String(error),
						},
					],
					isError: true,
				}
			}
		}

		server.registerTool(
			tool.name,
			{
				title: tool.title,
				description: tool.description,
				inputSchema: tool.inputSchema,
				outputSchema: tool.outputSchema,
				annotations: tool.annotations,
			},
			callback,
		)
	}

	return server
}
