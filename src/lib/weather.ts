export interface WeatherData {
    temp: number
    description: string
    icon: string
}

const TOKYO_LAT = 35.6895
const TOKYO_LON = 139.6917

export async function fetchTokyoWeather(): Promise<WeatherData | null> {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

    // APIキーが未設定の場合はモックデータを返す
    if (!apiKey || apiKey === "your_api_key_here") {
        console.warn("OpenWeather API key not configured, using mock data")
        return {
            temp: 15,
            description: "晴れ",
            icon: "01d",
        }
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${TOKYO_LAT}&lon=${TOKYO_LON}&appid=${apiKey}&units=metric&lang=ja`
        )

        if (!response.ok) {
            throw new Error(`Weather API error: ${response.status}`)
        }

        const data = await response.json()

        return {
            temp: Math.round(data.main.temp),
            description: data.weather[0].description,
            icon: data.weather[0].icon,
        }
    } catch (error) {
        console.error("Failed to fetch weather:", error)
        return null
    }
}

export function getWeatherIconUrl(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`
}
