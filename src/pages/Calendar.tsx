import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

type Announcement = {
    id: number
    title: string
    detail: string
    date: string
    isUnread: boolean
}

const initialAnnouncements: Announcement[] = [
    {
        id: 1,
        title: "閉寮日のお知らせ（仮）",
        detail: "12月28日〜1月4日は年末年始のため寮を閉鎖します。荷物は前日までに整理してください。",
        date: "2025-11-18",
        isUnread: true,
    },
    {
        id: 2,
        title: "点呼時間変更（仮）",
        detail: "11月25日（金）の夜点呼は防災訓練のため21:30→21:15に変更します。",
        date: "2025-11-17",
        isUnread: false,
    },
    {
        id: 3,
        title: "メンテナンス予定（仮）",
        detail: "11月30日 00:00〜02:00 にシステムメンテナンスを実施します。ログインが一時的にできなくなります。",
        date: "2025-11-15",
        isUnread: true,
    },
]

export default function Calendar() {
    const [announcements, setAnnouncements] = useState(initialAnnouncements)
    const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    const handleAnnouncementClick = (announcement: Announcement) => {
        setAnnouncements((prev) =>
            prev.map((a) =>
                a.id === announcement.id ? { ...a, isUnread: false } : a
            )
        )
        setSelectedAnnouncement(announcement)
        setIsDialogOpen(true)
    }

    return (
        <>
            <div className="flex flex-col gap-4">
                <h1 className="text-xl font-semibold">カレンダー・お知らせ</h1>
                <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
                    <div className="rounded-xl border bg-background p-6 min-h-[600px] flex flex-col">
                        <div className="text-sm text-muted-foreground mb-4">行事予定・閉寮日・点呼時間変更</div>
                        <div className="flex-1 rounded-md bg-muted/50 grid place-items-center">
                            <div className="text-center text-muted-foreground px-4">
                                <div className="text-lg mb-2">📅 カレンダービュー</div>
                                <div className="text-sm">Googleカレンダー連携やカスタムカレンダーを実装予定</div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border bg-background p-6 min-h-[600px] flex flex-col">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">最新のお知らせ一覧</div>
                            <span className="text-xs text-muted-foreground">未読 {announcements.filter(a => a.isUnread).length} 件</span>
                        </div>
                        <ul className="mt-4 space-y-2 text-sm overflow-y-auto max-h-[520px] pr-1">
                            {announcements.map((announcement) => (
                                <li key={announcement.id}>
                                    <button
                                        type="button"
                                        onClick={() => handleAnnouncementClick(announcement)}
                                        className="w-full rounded-lg border p-3 text-left hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="font-medium">{announcement.title}</span>
                                            {announcement.isUnread && (
                                                <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                                    未読
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-xs text-muted-foreground mt-1">{announcement.date}</div>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{selectedAnnouncement?.title ?? "お知らせ"}</DialogTitle>
                        <DialogDescription>{selectedAnnouncement?.date}</DialogDescription>
                    </DialogHeader>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        {selectedAnnouncement?.detail ?? "詳細はありません。"}
                    </p>
                </DialogContent>
            </Dialog>
        </>
    )
}
