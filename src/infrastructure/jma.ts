import { McpError } from "@/lib/errors"

export async function fetchWeatherOverview(areaId: string): Promise<unknown> {
    const url = `https://www.jma.go.jp/bosai/forecast/data/overview_forecast/${areaId}.json`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new McpError(`Failed to fetch weather overview: ${response.statusText}`);
        }

        const data = await response.json()
        return data
    } catch (error) {
        if (error instanceof McpError) {
            throw error
        }
        throw new McpError(`Failed to fetch weather overview: ${error}`)
    }
}
