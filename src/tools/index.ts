import { defineTool } from "@/types/mcp-tool.type"
import type { LazyToolType } from "@/types/mcp-tool.type"
import { GetTimeInputSchema, GetTimeOutputSchema } from "@/schemas/get-time.schema"

/**
 * ツールカタログ
 */
export const TOOL_CATALOG: LazyToolType[] = [
    // 時刻取得ツール
    defineTool({
        name: "get-time",
        title: "時刻取得 / Get Current Time",
        description: "指定したタイムゾーンの現在時刻を取得します。フォーマット文字列には date-fns の形式を使用します（例: 'yyyy-MM-dd HH:mm:ss', 'yyyy年MM月dd日 HH時mm分ss秒'）。24時間表記には 'HH' を使用してください。",
        inputSchema: GetTimeInputSchema.shape,
        outputSchema: GetTimeOutputSchema.shape,
        annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
        load: async () => (await import("./get-time")).default,
    }),
]
