import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Paperclip, Send, File, X } from "lucide-react"

interface Thread {
    id: number
    title: string
    author: string
    createdAt: string
    replyCount: number
}

interface Reply {
    id: number
    author: string
    content: string
    createdAt: string
    attachments?: { name: string; url: string }[]
}

export default function Board() {
    const [selectedThread, setSelectedThread] = useState<number | null>(1)
    const [replyText, setReplyText] = useState("")
    const [attachedFile, setAttachedFile] = useState<File | null>(null)

    // モックデータ
    const threads: Thread[] = [
        { id: 1, title: "数学の過去問について", author: "山田太郎", createdAt: "2025-11-20", replyCount: 5 },
        { id: 2, title: "定期試験の範囲", author: "佐藤花子", createdAt: "2025-11-19", replyCount: 12 },
        { id: 3, title: "体育祭の準備", author: "鈴木一郎", createdAt: "2025-11-18", replyCount: 8 },
        { id: 4, title: "図書室の新刊情報", author: "田中美咲", createdAt: "2025-11-17", replyCount: 3 },
        { id: 5, title: "プログラミング課題のヒント", author: "高橋健", createdAt: "2025-11-16", replyCount: 15 },
        { id: 6, title: "寮内Wi-Fiの調子", author: "伊藤愛", createdAt: "2025-11-15", replyCount: 6 },
        { id: 7, title: "英語の勉強法", author: "渡辺大輔", createdAt: "2025-11-14", replyCount: 10 },
        { id: 8, title: "夏休みの予定", author: "中村真由", createdAt: "2025-11-13", replyCount: 4 },
        { id: 9, title: "実験レポートの書き方", author: "小林勇", createdAt: "2025-11-12", replyCount: 7 },
        { id: 10, title: "サークル活動の連絡", author: "加藤結衣", createdAt: "2025-11-11", replyCount: 2 },
    ]

    const replies: Record<number, Reply[]> = {
        1: [
            {
                id: 1,
                author: "山田太郎",
                content: "2023年度の数学の過去問を共有します。特に第3問が難しいです。",
                createdAt: "2025-11-20 10:30",
                attachments: [{ name: "math_2023.pdf", url: "#" }],
            },
            {
                id: 2,
                author: "佐藤花子",
                content: "ありがとうございます！第3問、確かに難しいですね。解法のヒントをいただけますか？",
                createdAt: "2025-11-20 11:15",
            },
            {
                id: 3,
                author: "鈴木一郎",
                content: "第3問は微分の応用です。まず関数のグラフを描いてみると理解しやすいですよ。",
                createdAt: "2025-11-20 12:00",
            },
            {
                id: 4,
                author: "田中美咲",
                content: "参考資料を添付します。",
                createdAt: "2025-11-20 14:30",
                attachments: [{ name: "differential_guide.pdf", url: "#" }],
            },
            {
                id: 5,
                author: "山田太郎",
                content: "みなさんありがとうございます！とても参考になりました。",
                createdAt: "2025-11-20 16:00",
            },
        ],
    }

    const currentThread = threads.find((t) => t.id === selectedThread)
    const currentReplies = selectedThread ? replies[selectedThread] || [] : []

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setAttachedFile(e.target.files[0])
        }
    }

    const handleRemoveFile = () => {
        setAttachedFile(null)
    }

    const handleSendReply = () => {
        if (!replyText.trim() && !attachedFile) return
        console.log("Send reply:", { text: replyText, file: attachedFile })
        setReplyText("")
        setAttachedFile(null)
    }

    return (
        <div className="grid gap-4 md:grid-cols-3 h-[calc(100vh-8rem)]">
            {/* スレッド一覧 */}
            <div className="rounded-xl border bg-background md:col-span-1 overflow-hidden flex flex-col">
                <div className="border-b p-3 text-sm font-semibold">スレッド一覧</div>
                <div className="flex-1 overflow-y-auto">
                    <ul className="divide-y">
                        {threads.map((thread) => (
                            <li
                                key={thread.id}
                                className={`p-3 hover:bg-muted/50 cursor-pointer transition-colors ${selectedThread === thread.id ? "bg-muted" : ""
                                    }`}
                                onClick={() => setSelectedThread(thread.id)}
                            >
                                <div className="text-sm font-medium mb-1">{thread.title}</div>
                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>{thread.author}</span>
                                    <span>{thread.replyCount}件</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* 詳細・返信エリア */}
            <div className="rounded-xl border bg-background md:col-span-2 flex flex-col overflow-hidden">
                <div className="border-b p-3 text-sm font-semibold">
                    {currentThread ? currentThread.title : "スレッドを選択してください"}
                </div>

                {selectedThread ? (
                    <>
                        {/* 返信リスト */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {currentReplies.map((reply) => (
                                <div key={reply.id} className="rounded-md bg-muted/50 p-3 space-y-2">
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <span className="font-medium text-foreground">{reply.author}</span>
                                        <span>{reply.createdAt}</span>
                                    </div>
                                    <div className="text-sm">{reply.content}</div>
                                    {reply.attachments && reply.attachments.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {reply.attachments.map((attachment, idx) => (
                                                <a
                                                    key={idx}
                                                    href={attachment.url}
                                                    className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs hover:bg-muted/50"
                                                >
                                                    <File className="h-3 w-3" />
                                                    {attachment.name}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* 返信入力エリア */}
                        <div className="border-t p-4 space-y-3">
                            <textarea
                                className="w-full rounded-md border px-3 py-2 text-sm min-h-20 resize-none"
                                placeholder="返信を書く... (Ctrl+Enterで送信)"
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && e.ctrlKey) {
                                        handleSendReply()
                                    }
                                }}
                            />
                            <div className="flex items-center gap-2">
                                <label className="inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm cursor-pointer hover:bg-muted/50">
                                    <Paperclip className="h-4 w-4 mr-1.5" />
                                    ファイル添付
                                    <input type="file" className="hidden" onChange={handleFileChange} />
                                </label>
                                {attachedFile && (
                                    <div className="flex items-center gap-2 rounded-md border px-2 py-1 text-xs bg-muted/50">
                                        <File className="h-3 w-3" />
                                        <span>{attachedFile.name}</span>
                                        <button onClick={handleRemoveFile} className="hover:text-destructive">
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                )}
                                <div className="flex-1" />
                                <Button onClick={handleSendReply} disabled={!replyText.trim() && !attachedFile}>
                                    <Send className="h-4 w-4 mr-1.5" />
                                    送信
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 grid place-items-center text-muted-foreground">
                        左からスレッドを選択してください
                    </div>
                )}
            </div>
        </div>
    )
}
