import { z } from "zod"

export const GetTimeInputSchema = z.object({
    timezone: z.string().min(1).describe("タイムゾーン (例: 'Asia/Tokyo')"),
    formatStr: z.string().min(1).describe("フォーマット文字列 (date-fns形式)")
})

export const GetTimeOutputSchema = z.object({
    time: z.string().describe("フォーマットされた日時文字列")
})
