export default function AnnouncementsPage() {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-xl font-semibold">お知らせ</h1>
            <div className="rounded-xl border bg-background p-6 min-h-[400px]">
                <div className="text-sm text-muted-foreground mb-4">最新のお知らせ一覧</div>
                <ul className="space-y-2 text-sm">
                    <li className="rounded-md border p-3">閉寮日のお知らせ（仮）</li>
                    <li className="rounded-md border p-3">点呼時間変更（仮）</li>
                    <li className="rounded-md border p-3">メンテナンス予定（仮）</li>
                </ul>
            </div>
        </div>
    )
}
