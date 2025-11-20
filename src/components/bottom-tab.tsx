import React from "react"
import { NavLink } from "react-router-dom"
import { Home, FileText, MessageSquare, Calendar, Book, Settings } from "lucide-react"

const tabs = [
    { to: "/dashboard", label: "ホーム", icon: Home },
    { to: "/requests", label: "申請", icon: FileText },
    { to: "/board", label: "掲示板", icon: MessageSquare },
    { to: "/calendar", label: "カレンダー・お知らせ", icon: Calendar },
    { to: "/library", label: "図書", icon: Book },
    { to: "/settings", label: "設定", icon: Settings },
]
export default function BottomTab() {
    return (
        <nav className="fixed inset-x-0 bottom-0 z-50 border-t bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 md:hidden">
            <ul className="grid grid-cols-6">
                {tabs.map((t) => {
                    const Icon = t.icon
                    return (
                        <li key={t.to}>
                            <NavLink
                                to={t.to}
                                className={({ isActive }) =>
                                    `flex flex-col items-center justify-center gap-1 py-2 text-xs ${isActive ? "text-primary" : "text-muted-foreground"
                                    }`
                                }
                            >
                                <Icon className="h-5 w-5" />
                                <span>{t.label}</span>
                            </NavLink>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
