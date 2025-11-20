import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Cloud, CloudRain, CloudSnow, Sun, CloudDrizzle } from "lucide-react"
import { fetchTokyoWeather, getWeatherIconUrl, type WeatherData } from "@/lib/weather"

export default function Dashboard() {
    const [currentTime, setCurrentTime] = useState(new Date())
    const [weather, setWeather] = useState<WeatherData | null>(null)
    const [weatherLoading, setWeatherLoading] = useState(true)

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 1000)

        // 天気情報を取得
        fetchTokyoWeather().then((data) => {
            setWeather(data)
            setWeatherLoading(false)
        })

        return () => clearInterval(timer)
    }, [])

    const getWeatherIcon = (icon: string) => {
        // OpenWeatherMapのアイコンコードに基づく
        const code = icon.substring(0, 2)
        switch (code) {
            case "01": return <Sun className="h-8 w-8" />
            case "02": case "03": case "04": return <Cloud className="h-8 w-8" />
            case "09": case "10": return <CloudRain className="h-8 w-8" />
            case "11": return <CloudRain className="h-8 w-8" />
            case "13": return <CloudSnow className="h-8 w-8" />
            case "50": return <CloudDrizzle className="h-8 w-8" />
            default: return <Cloud className="h-8 w-8" />
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
                <div className="rounded-xl border p-6 bg-background">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                            <div className="text-sm text-muted-foreground">
                                {currentTime.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })}
                            </div>
                            <div className="mt-2 text-5xl font-bold tracking-tight">
                                {currentTime.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </div>
                        </div>
                        <div className="ml-4 flex flex-col items-end justify-start text-right">
                            <div className="text-xs text-muted-foreground tracking-wide">次の点呼</div>
                            <div className="mt-1 text-xl font-semibold">本日 21:30</div>
                        </div>
                    </div>
                    <div className="border-t pt-4 mt-2">
                        <div className="text-sm text-muted-foreground mb-3">東京の天気</div>
                        {weatherLoading ? (
                            <div className="flex items-center gap-4">
                                <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
                                <div className="flex-1">
                                    <div className="h-10 w-16 bg-muted rounded animate-pulse" />
                                </div>
                                <div className="h-8 w-24 bg-muted rounded animate-pulse" />
                            </div>
                        ) : weather ? (
                            <div className="flex items-center gap-4">
                                {getWeatherIcon(weather.icon)}
                                <div className="flex-1">
                                    <div className="text-4xl font-bold">{weather.temp}°C</div>
                                    <div className="text-sm text-muted-foreground">{weather.description}</div>
                                </div>
                                <img
                                    src={getWeatherIconUrl(weather.icon)}
                                    alt={weather.description}
                                    className="h-16 w-16"
                                />
                            </div>
                        ) : (
                            <div className="text-sm text-muted-foreground">天気情報を取得できませんでした</div>
                        )}
                    </div>
                </div>

                <Link to="/point-log" className="rounded-xl border p-6 bg-background hover:bg-muted/50 transition-colors cursor-pointer relative overflow-hidden">
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <div className="text-sm text-muted-foreground mb-2">ポイント</div>
                            <div className="text-6xl font-bold text-primary">5.9<span className="text-3xl">pt</span></div>
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground mb-2">警告書</div>
                            <div className="text-6xl font-bold text-primary">4<span className="text-3xl">枚</span></div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-3 bg-linear-to-r from-green-500 via-amber-400 to-red-500 rounded-full overflow-hidden">
                            <div className="h-full bg-linear-to-r from-pink-500 to-red-500 rounded-full" style={{ width: '95%' }} />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>0pt</span>
                            <span>2.5pt</span>
                            <span>4.5pt</span>
                            <span>6.0pt</span>
                        </div>
                    </div>
                </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border p-4 bg-background min-h-64">
                    <div className="flex items-center justify-between mb-2">
                        <div className="text-sm text-muted-foreground">お知らせ</div>
                        <Link to="/board" className="text-xs text-primary hover:underline">もっと見る</Link>
                    </div>
                    <ul className="mt-2 space-y-2 text-sm">
                        <li className="rounded-md border p-2">閉寮日のお知らせ（仮）</li>
                        <li className="rounded-md border p-2">点呼時間変更（仮）</li>
                    </ul>
                </div>
                <div className="rounded-xl border p-4 bg-background">
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">今日の予定</div>
                        <Link to="/calendar" className="text-xs text-primary hover:underline">カレンダーを見る</Link>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm">
                        {[
                            { time: "07:30", title: "朝点呼" },
                            { time: "12:40", title: "欠食締切リマインド" },
                            { time: "21:30", title: "夜点呼" },
                        ].map((ev, i) => (
                            <li key={i} className="flex items-center justify-between rounded-md border p-2">
                                <span className="font-mono text-muted-foreground">{ev.time}</span>
                                <span className="ml-3 flex-1">{ev.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
