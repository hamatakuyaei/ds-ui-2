import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Search, ChevronLeft, ChevronRight } from "lucide-react"

interface PointRecord {
    id: number
    date: string
    violation: string
    points: number
    status: "active" | "reset"
}

export default function PointLog() {
    const [searchQuery, setSearchQuery] = useState("")
    const [sortBy, setSortBy] = useState<"date-desc" | "date-asc" | "points-desc" | "points-asc">("date-desc")
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    // モックデータ
    const allRecords: PointRecord[] = [
        { id: 1, date: "2025-11-15", violation: "門限遅刻（15分）", points: 1.0, status: "active" },
        { id: 2, date: "2025-11-10", violation: "点呼欠席（事前連絡なし）", points: 2.0, status: "active" },
        { id: 3, date: "2025-11-05", violation: "共用部の騒音", points: 1.5, status: "active" },
        { id: 4, date: "2025-11-01", violation: "清掃未実施", points: 1.4, status: "active" },
        { id: 5, date: "2025-10-28", violation: "門限遅刻（30分）", points: 1.5, status: "reset" },
        { id: 6, date: "2025-10-20", violation: "無断外泊", points: 3.0, status: "reset" },
        { id: 7, date: "2025-10-15", violation: "点呼遅刻", points: 0.5, status: "reset" },
        { id: 8, date: "2025-10-10", violation: "ゴミ分別違反", points: 0.8, status: "reset" },
        { id: 9, date: "2025-10-05", violation: "共用部の私物放置", points: 1.0, status: "reset" },
        { id: 10, date: "2025-09-28", violation: "洗濯機使用時間違反", points: 0.5, status: "reset" },
        { id: 11, date: "2025-09-20", violation: "門限遅刻（10分）", points: 0.8, status: "reset" },
        { id: 12, date: "2025-09-15", violation: "騒音注意（夜間）", points: 1.2, status: "reset" },
    ]

    // 検索とソート
    const filteredAndSortedRecords = useMemo(() => {
        let filtered = allRecords.filter((record) =>
            record.violation.toLowerCase().includes(searchQuery.toLowerCase())
        )

        const sorted = [...filtered].sort((a, b) => {
            switch (sortBy) {
                case "date-desc":
                    return new Date(b.date).getTime() - new Date(a.date).getTime()
                case "date-asc":
                    return new Date(a.date).getTime() - new Date(b.date).getTime()
                case "points-desc":
                    return b.points - a.points
                case "points-asc":
                    return a.points - b.points
                default:
                    return 0
            }
        })

        return sorted
    }, [searchQuery, sortBy])

    // ページネーション
    const totalPages = Math.ceil(filteredAndSortedRecords.length / itemsPerPage)
    const paginatedRecords = filteredAndSortedRecords.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    const activePoints = allRecords
        .filter((r) => r.status === "active")
        .reduce((sum, r) => sum + r.points, 0)

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-xl font-semibold">ポイント・指導履歴</h1>

            {/* 銀行残高風の大表示 */}
            <div className="rounded-xl border bg-background p-6">
                <div className="text-sm text-muted-foreground mb-2">現在の累積ポイント</div>
                <div className="text-5xl font-bold mb-4">{activePoints.toFixed(1)} pt</div>
                <div className="flex items-center gap-4 text-sm">
                    <div>
                        <span className="text-muted-foreground">最終違反日: </span>
                        <span className="font-medium">2025-11-15</span>
                    </div>
                    <div className="h-4 w-px bg-border" />
                    <div>
                        <span className="text-muted-foreground">ポイント消滅まで: </span>
                        <span className="font-semibold text-primary">72日</span>
                    </div>
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                    ※ 3ヶ月間違反がない場合、ポイントは自動的にリセットされます。
                </div>
            </div>

            {/* 検索とソート */}
            <div className="flex items-center gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="違反内容で検索..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                    <SelectTrigger className="w-40">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="date-desc">日付（新しい順）</SelectItem>
                        <SelectItem value="date-asc">日付（古い順）</SelectItem>
                        <SelectItem value="points-desc">ポイント（高い順）</SelectItem>
                        <SelectItem value="points-asc">ポイント（低い順）</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* テーブル */}
            <div className="rounded-xl border bg-background">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>日付</TableHead>
                            <TableHead>違反内容</TableHead>
                            <TableHead className="text-right">ポイント</TableHead>
                            <TableHead className="text-right">状態</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedRecords.map((record) => (
                            <TableRow key={record.id}>
                                <TableCell className="font-medium">{record.date}</TableCell>
                                <TableCell>{record.violation}</TableCell>
                                <TableCell className="text-right font-semibold">+{record.points.toFixed(1)} pt</TableCell>
                                <TableCell className="text-right">
                                    {record.status === "active" ? (
                                        <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-xs text-amber-800">
                                            有効
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                                            消滅済
                                        </span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* ページネーション */}
            <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                    {filteredAndSortedRecords.length}件中 {(currentPage - 1) * itemsPerPage + 1}-
                    {Math.min(currentPage * itemsPerPage, filteredAndSortedRecords.length)}件を表示
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className="text-sm">
                        {currentPage} / {totalPages}
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
