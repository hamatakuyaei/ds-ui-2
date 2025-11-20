import React, { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useTheme } from "@/components/theme-provider"
import { Moon, Sun, Monitor } from "lucide-react"

export default function Settings() {
    const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false)
    const { theme, setTheme } = useTheme()

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-xl font-semibold">設定</h1>
            <section className="rounded-xl border bg-background p-4">
                <h2 className="text-sm font-medium">テーマ</h2>
                <p className="mt-2 text-xs text-muted-foreground">表示モードを選択してください。</p>
                <div className="mt-3 flex gap-2">
                    <button
                        onClick={() => setTheme("light")}
                        className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-muted/50 ${theme === "light" ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""
                            }`}
                    >
                        <Sun className="h-4 w-4" />
                        ライト
                    </button>
                    <button
                        onClick={() => setTheme("dark")}
                        className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-muted/50 ${theme === "dark" ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""
                            }`}
                    >
                        <Moon className="h-4 w-4" />
                        ダーク
                    </button>
                    <button
                        onClick={() => setTheme("system")}
                        className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-muted/50 ${theme === "system" ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""
                            }`}
                    >
                        <Monitor className="h-4 w-4" />
                        システム
                    </button>
                </div>
            </section>
            <section className="rounded-xl border bg-background p-4">
                <h2 className="text-sm font-medium">Mimamail宛先設定</h2>
                <div className="mt-3 flex gap-2">
                    <input className="flex-1 rounded-md border px-3 py-2 text-sm" placeholder="parent@example.com" />
                    <button className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">保存</button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">保存時に確認メールを送信します。</p>
            </section>
            <section className="rounded-xl border bg-background p-4">
                <h2 className="text-sm font-medium">パスワード変更</h2>
                <p className="mt-2 text-xs text-muted-foreground">セキュリティのため、パスワードを定期的に変更することを推奨します。</p>
                <div className="mt-3">
                    <Dialog open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen}>
                        <DialogTrigger asChild>
                            <button className="rounded-md border px-4 py-2 text-sm hover:bg-muted/50">パスワードを変更する</button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>パスワード変更</DialogTitle>
                                <DialogDescription>
                                    現在のパスワードと新しいパスワードを入力してください。
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <label className="text-sm font-medium">現在のパスワード</label>
                                    <input className="rounded-md border px-3 py-2 text-sm" type="password" placeholder="現在のパスワード" />
                                </div>
                                <div className="grid gap-2">
                                    <label className="text-sm font-medium">新しいパスワード</label>
                                    <input className="rounded-md border px-3 py-2 text-sm" type="password" placeholder="新しいパスワード" />
                                </div>
                                <div className="grid gap-2">
                                    <label className="text-sm font-medium">新しいパスワード（確認）</label>
                                    <input className="rounded-md border px-3 py-2 text-sm" type="password" placeholder="もう一度入力" />
                                </div>
                            </div>
                            <DialogFooter>
                                <button
                                    className="rounded-md border px-4 py-2 text-sm"
                                    onClick={() => setIsPasswordDialogOpen(false)}
                                >
                                    キャンセル
                                </button>
                                <button className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">
                                    変更する
                                </button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </section>
        </div>
    )
}
