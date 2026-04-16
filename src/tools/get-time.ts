import { z } from "zod"
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js"
import type { RequestHandlerExtra } from "@modelcontextprotocol/sdk/shared/protocol.js"
import type { ServerRequest, ServerNotification } from "@modelcontextprotocol/sdk/types.js"
import { GetTimeInputSchema } from "@/schemas/get-time.schema"
import { toZonedTime, format } from 'date-fns-tz'

export default async function handler({
    timezone,
    formatStr
}: z.infer<typeof GetTimeInputSchema>,
    extra: RequestHandlerExtra<ServerRequest, ServerNotification>
): Promise<CallToolResult> {
    // 現在時刻を取得
    const now = new Date()
    // 指定されたタイムゾーンに変換
    const zonedTime = toZonedTime(now, timezone)
    // 指定された形式でフォーマット
    const formattedTime = format(zonedTime, formatStr, { timeZone: timezone })
    return {
        content: [{ type: "text" as const, text: formattedTime }],
        structuredContent: { time: formattedTime }
    }
}
