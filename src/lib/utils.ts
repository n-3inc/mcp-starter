/**
 * カンマ区切りのツール名文字列をパースし、一意なツール名の Set を返す
 * @example parseToolSelection("get-time, get-weather") // Set {"get-time", "get-weather"}
 */
export const parseToolSelection = (tools: string): Set<string> => {
    return new Set(
        tools
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
    )
}