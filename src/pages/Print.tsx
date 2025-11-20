import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, File, X, Printer } from "lucide-react"

interface PrintJob {
    id: number
    filename: string
    pages: number
    status: "pending" | "printing" | "completed"
    createdAt: string
}

export default function Print() {
    const [uploadedFile, setUploadedFile] = useState<File | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [copies, setCopies] = useState("1")
    const [colorMode, setColorMode] = useState("bw")
    const [orientation, setOrientation] = useState("portrait")

    // モック印刷履歴
    const printJobs: PrintJob[] = [
        { id: 1, filename: "レポート_情報工学.pdf", pages: 5, status: "completed", createdAt: "2025-11-20 14:30" },
        { id: 2, filename: "数学_演習問題.pdf", pages: 12, status: "completed", createdAt: "2025-11-19 10:15" },
        { id: 3, filename: "英語_プレゼン資料.pdf", pages: 8, status: "pending", createdAt: "2025-11-18 16:45" },
    ]

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0]
            if (file.type === "application/pdf") {
                setUploadedFile(file)
            } else {
                alert("PDFファイルのみアップロード可能です")
            }
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0]
            if (file.type === "application/pdf") {
                setUploadedFile(file)
            } else {
                alert("PDFファイルのみアップロード可能です")
            }
        }
    }

    const handleRemoveFile = () => {
        setUploadedFile(null)
    }

    const handlePrint = () => {
        if (!uploadedFile) return
        console.log("Print job:", { file: uploadedFile, copies, colorMode, orientation })
        // 実際のAPI呼び出し予定
        setUploadedFile(null)
        setCopies("1")
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "pending":
                return <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-xs text-amber-800">印刷待ち</span>
            case "printing":
                return <span className="inline-flex items-center rounded-md bg-blue-100 px-2 py-0.5 text-xs text-blue-800">印刷中</span>
            case "completed":
                return <span className="inline-flex items-center rounded-md bg-green-100 px-2 py-0.5 text-xs text-green-800">完了</span>
            default:
                return null
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-xl font-semibold">Webプリント</h1>

            {/* アップロードエリア */}
            <div className="rounded-xl border bg-background p-6">
                <div className="text-sm text-muted-foreground mb-3">PDFファイルをアップロード</div>
                <div
                    className={`h-48 rounded-md border-2 border-dashed grid place-items-center transition-colors ${isDragging ? "border-primary bg-primary/5" : "border-border"
                        }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    {uploadedFile ? (
                        <div className="flex items-center gap-3">
                            <File className="h-8 w-8 text-muted-foreground" />
                            <div>
                                <div className="text-sm font-medium">{uploadedFile.name}</div>
                                <div className="text-xs text-muted-foreground">
                                    {(uploadedFile.size / 1024).toFixed(1)} KB
                                </div>
                            </div>
                            <button
                                onClick={handleRemoveFile}
                                className="ml-2 text-muted-foreground hover:text-destructive"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    ) : (
                        <label className="flex flex-col items-center gap-2 cursor-pointer">
                            <Upload className="h-10 w-10 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                                ここにファイルをドロップ または クリックして選択
                            </span>
                            <input type="file" className="hidden" accept="application/pdf" onChange={handleFileChange} />
                        </label>
                    )}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">10MBまで / PDFのみ</div>
            </div>

            {/* 印刷設定 */}
            {uploadedFile && (
                <div className="rounded-xl border bg-background p-6 space-y-4">
                    <h2 className="text-sm font-semibold">印刷設定</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm text-muted-foreground">部数</label>
                            <Input
                                type="number"
                                min="1"
                                max="10"
                                value={copies}
                                onChange={(e) => setCopies(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-muted-foreground">カラーモード</label>
                            <Select value={colorMode} onValueChange={setColorMode}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="bw">白黒</SelectItem>
                                    <SelectItem value="color">カラー</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-muted-foreground">用紙方向</label>
                            <Select value={orientation} onValueChange={setOrientation}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="portrait">縦</SelectItem>
                                    <SelectItem value="landscape">横</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <Button onClick={handlePrint} className="w-full">
                        <Printer className="h-4 w-4 mr-2" />
                        印刷予約
                    </Button>
                </div>
            )}

            {/* 印刷履歴 */}
            <div className="rounded-xl border bg-background">
                <div className="border-b p-3 text-sm font-semibold">印刷履歴</div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ファイル名</TableHead>
                            <TableHead>ページ数</TableHead>
                            <TableHead>ステータス</TableHead>
                            <TableHead>予約日時</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {printJobs.map((job) => (
                            <TableRow key={job.id}>
                                <TableCell className="font-medium">{job.filename}</TableCell>
                                <TableCell>{job.pages}ページ</TableCell>
                                <TableCell>{getStatusBadge(job.status)}</TableCell>
                                <TableCell className="text-muted-foreground text-sm">{job.createdAt}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
