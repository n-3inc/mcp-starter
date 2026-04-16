import { createMcpHandler } from "agents/mcp"
import { parseToolSelection } from "@/lib/utils"
import { createMcpServer } from "@/lib/create-mcp-server"

// 利用可能なMCPツール情報
import { TOOL_CATALOG } from "@/tools"

export default {
    async fetch(request: Request, env: Env, ctx: ExecutionContext) {
        const url = new URL(request.url)

        const toolsParam = url.searchParams.get("tools")

        if (!toolsParam) {
            return new Response("Bad Request: 'tools' parameter is required", { status: 400 })
        }

		// カタログから該当のツールを選択
		const toolNames = parseToolSelection(toolsParam)
		const selectedTools = TOOL_CATALOG.filter((t) => toolNames.has(t.name))

		// MCPサーバーを生成
		const server = await createMcpServer(selectedTools, {
			env,
			ctx,
			request,
		})

        const handler = createMcpHandler(server)
        return handler(request, env, ctx)
    }
}