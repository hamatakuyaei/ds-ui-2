import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function Account() {
    // TODO: 実データに差し替え（認証連携時）
    const user = {
        name: "山田 太郎",
        email: "taro.yamada@example.com",
        avatar: "",
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="rounded-xl border p-6 bg-background">
                <h1 className="text-2xl font-semibold tracking-tight">アカウント</h1>
                <p className="text-sm text-muted-foreground mt-1">プロフィール情報を確認・更新できます。</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border p-6 bg-background flex flex-col items-center text-center gap-4">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>
                            {user.name.slice(0, 1)}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="text-lg font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                </div>

                <div className="rounded-xl border p-6 bg-background md:col-span-2">
                    <h2 className="text-sm font-medium text-muted-foreground mb-4">セキュリティ</h2>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <div className="font-medium">パスワード</div>
                            <div className="text-sm text-muted-foreground">安全のため、定期的な変更をおすすめします。</div>
                        </div>
                        <Button asChild variant="outline">
                            <Link to="/settings">設定を開く</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
