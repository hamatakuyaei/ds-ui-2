import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Search, BookOpen, Calendar } from "lucide-react"

interface BorrowedBook {
    id: number
    title: string
    author: string
    borrowedAt: string
    dueDate: string
    status: "borrowed" | "overdue" | "returned"
}

export default function Library() {
    const [searchQuery, setSearchQuery] = useState("")

    // モックデータ
    const borrowedBooks: BorrowedBook[] = [
        { id: 1, title: "線形代数入門", author: "松坂和夫", borrowedAt: "2025-11-10", dueDate: "2025-12-10", status: "borrowed" },
        { id: 2, title: "プログラミング言語C", author: "Brian W. Kernighan", borrowedAt: "2025-11-15", dueDate: "2025-12-15", status: "borrowed" },
        { id: 3, title: "物理学の基礎", author: "小出昭一郎", borrowedAt: "2025-11-05", dueDate: "2025-11-20", status: "overdue" },
        { id: 4, title: "微分積分学", author: "笠原晧司", borrowedAt: "2025-10-20", dueDate: "2025-11-20", status: "returned" },
        { id: 5, title: "データ構造とアルゴリズム", author: "渡部有隆", borrowedAt: "2025-10-15", dueDate: "2025-11-15", status: "returned" },
    ]

    const filteredBooks = borrowedBooks.filter(
        (book) =>
            book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.author.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const getStatusBadge = (status: string, dueDate: string) => {
        if (status === "overdue") {
            return <span className="inline-flex items-center rounded-md bg-red-100 px-2 py-0.5 text-xs text-red-800">延滞中</span>
        } else if (status === "borrowed") {
            const daysLeft = Math.ceil((new Date(dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
            if (daysLeft <= 3) {
                return <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-xs text-amber-800">返却期限接近</span>
            }
            return <span className="inline-flex items-center rounded-md bg-blue-100 px-2 py-0.5 text-xs text-blue-800">貸出中</span>
        } else {
            return <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">返却済</span>
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-xl font-semibold">フロアライブラリー</h1>

            {/* 概要カード */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border bg-background p-4">
                    <div className="flex items-center gap-3">
                        <BookOpen className="h-8 w-8 text-primary" />
                        <div>
                            <div className="text-sm text-muted-foreground">貸出中</div>
                            <div className="text-2xl font-bold">3冊</div>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                    <div className="flex items-center gap-3">
                        <Calendar className="h-8 w-8 text-amber-600" />
                        <div>
                            <div className="text-sm text-muted-foreground">返却期限接近</div>
                            <div className="text-2xl font-bold">1冊</div>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-red-100 grid place-items-center">
                            <span className="text-red-800 font-bold text-sm">!</span>
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground">延滞中</div>
                            <div className="text-2xl font-bold text-red-600">1冊</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* バーコード読取エリア（仮実装） */}
            <div className="rounded-xl border bg-background p-4">
                <div className="text-sm font-semibold mb-3">バーコード読取（今後実装予定）</div>
                <div className="h-32 rounded-md bg-muted/50 grid place-items-center text-muted-foreground text-sm">
                    カメラ機能は今後対応予定です
                </div>
            </div>

            {/* 検索 */}
            <div className="flex items-center gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="書籍名・著者名で検索..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>
            </div>

            {/* 貸借履歴テーブル */}
            <div className="rounded-xl border bg-background">
                <div className="border-b p-3 text-sm font-semibold">貸借履歴</div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>書籍名</TableHead>
                            <TableHead>著者</TableHead>
                            <TableHead>貸出日</TableHead>
                            <TableHead>返却期限</TableHead>
                            <TableHead className="text-right">状態</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredBooks.map((book) => (
                            <TableRow key={book.id}>
                                <TableCell className="font-medium">{book.title}</TableCell>
                                <TableCell className="text-muted-foreground">{book.author}</TableCell>
                                <TableCell className="text-sm">{book.borrowedAt}</TableCell>
                                <TableCell className="text-sm">
                                    {book.status === "returned" ? "-" : book.dueDate}
                                </TableCell>
                                <TableCell className="text-right">{getStatusBadge(book.status, book.dueDate)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
