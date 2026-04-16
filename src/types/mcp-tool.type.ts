import { z } from "zod"
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js"
import type { RequestHandlerExtra } from "@modelcontextprotocol/sdk/shared/protocol.js"
import type { ServerRequest, ServerNotification } from "@modelcontextprotocol/sdk/types.js"
import type { ToolAnnotations } from "@modelcontextprotocol/sdk/spec.types.js"

export interface McpContext {
    env: Env;
    ctx: ExecutionContext;
    request: Request;
}

export type McpToolHandlerType = (
    this: McpContext,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    input: any,
    extra: RequestHandlerExtra<ServerRequest, ServerNotification>
) => Promise<CallToolResult>

export type LazyToolType = {
    name: string                             // MCPツール名 例: "util-echo"
    title: string                            // MCPツールのタイトル 例: "テキスト出力ツール / Text Output Tool"
    description: string                      // MCPツールの説明
    inputSchema?: z.ZodRawShape              // MCPツールが受け取り可能な引数のスキーマ
    outputSchema?: z.ZodRawShape             // MCPツールが返す出力のスキーマ
    load: () => Promise<McpToolHandlerType>  // 実行時にだけ実装を import
    annotations?: ToolAnnotations            // MCPツールのアノテーション（動作ヒント）
}

export function defineTool(t: LazyToolType): LazyToolType {
    return t
}
