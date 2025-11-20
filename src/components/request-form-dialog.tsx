import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog"
import { Button } from "./ui/button"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Calendar } from "./ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { CalendarIcon } from "lucide-react"

interface RequestFormDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    requestType: "meal" | "stay" | null
}

export function RequestFormDialog({ open, onOpenChange, requestType }: RequestFormDialogProps) {
    const [step, setStep] = useState<"form" | "confirm">("form")
    const [mealType, setMealType] = useState<string>("")
    const [date, setDate] = useState<Date>()
    const [reason, setReason] = useState("")
    const [stayType, setStayType] = useState<string>("")
    const [startDate, setStartDate] = useState<Date>()
    const [endDate, setEndDate] = useState<Date>()
    const [destination, setDestination] = useState("")

    const resetForm = () => {
        setStep("form")
        setMealType("")
        setDate(undefined)
        setReason("")
        setStayType("")
        setStartDate(undefined)
        setEndDate(undefined)
        setDestination("")
    }

    const handleClose = () => {
        resetForm()
        onOpenChange(false)
    }

    const validateForm = () => {
        if (requestType === "meal") {
            if (!mealType || !date || !reason.trim()) return false
            // 期限チェック: 欠食は前日17時まで
            const deadline = new Date(date)
            deadline.setDate(deadline.getDate() - 1)
            deadline.setHours(17, 0, 0, 0)
            if (new Date() > deadline) return false
        } else if (requestType === "stay") {
            if (!stayType || !startDate || !endDate || !destination.trim()) return false
            if (startDate > endDate) return false
            // 休日外泊は前日12時まで、特別外泊は3日前まで
            const deadline = new Date(startDate)
            if (stayType === "weekend") {
                deadline.setDate(deadline.getDate() - 1)
                deadline.setHours(12, 0, 0, 0)
            } else {
                deadline.setDate(deadline.getDate() - 3)
            }
            if (new Date() > deadline) return false
        }
        return true
    }

    const handleSubmit = () => {
        if (step === "form") {
            if (validateForm()) {
                setStep("confirm")
            }
        } else {
            // 実際の送信処理（API呼び出し予定）
            console.log("Submit request:", { requestType, mealType, date, reason, stayType, startDate, endDate, destination })
            handleClose()
        }
    }

    const formatDate = (date: Date | undefined) => {
        if (!date) return ""
        return date.toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric" })
    }

    const getDeadlineText = () => {
        if (requestType === "meal" && date) {
            const deadline = new Date(date)
            deadline.setDate(deadline.getDate() - 1)
            deadline.setHours(17, 0, 0, 0)
            return `申請期限: ${formatDate(deadline)} 17:00`
        } else if (requestType === "stay" && startDate) {
            const deadline = new Date(startDate)
            if (stayType === "weekend") {
                deadline.setDate(deadline.getDate() - 1)
                deadline.setHours(12, 0, 0, 0)
                return `申請期限: ${formatDate(deadline)} 12:00`
            } else {
                deadline.setDate(deadline.getDate() - 3)
                return `申請期限: ${formatDate(deadline)} まで`
            }
        }
        return ""
    }

    if (!requestType) return null

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {requestType === "meal" ? "欠食届" : "外泊届"}
                        {step === "confirm" && " - 確認"}
                    </DialogTitle>
                    <DialogDescription>
                        {step === "form" ? "必要事項を入力してください" : "以下の内容で申請します"}
                    </DialogDescription>
                </DialogHeader>

                {step === "form" ? (
                    <div className="space-y-4">
                        {requestType === "meal" ? (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="meal-type">食事種別</Label>
                                    <Select value={mealType} onValueChange={setMealType}>
                                        <SelectTrigger id="meal-type">
                                            <SelectValue placeholder="選択してください" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="breakfast">朝食</SelectItem>
                                            <SelectItem value="lunch">昼食</SelectItem>
                                            <SelectItem value="dinner">夕食</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>対象日</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" className="w-full justify-start text-left">
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {date ? formatDate(date) : "日付を選択"}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar mode="single" selected={date} onSelect={setDate} />
                                        </PopoverContent>
                                    </Popover>
                                    {date && <p className="text-xs text-muted-foreground">{getDeadlineText()}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="reason">理由</Label>
                                    <textarea
                                        id="reason"
                                        className="w-full rounded-md border px-3 py-2 text-sm min-h-20"
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                        placeholder="欠食の理由を入力してください"
                                    />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="stay-type">外泊種別</Label>
                                    <Select value={stayType} onValueChange={setStayType}>
                                        <SelectTrigger id="stay-type">
                                            <SelectValue placeholder="選択してください" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="weekend">休日外泊</SelectItem>
                                            <SelectItem value="special">特別外泊</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>開始日</Label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button variant="outline" className="w-full justify-start text-left text-sm">
                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                    {startDate ? startDate.toLocaleDateString("ja-JP", { month: "short", day: "numeric" }) : "選択"}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0">
                                                <Calendar mode="single" selected={startDate} onSelect={setStartDate} />
                                            </PopoverContent>
                                        </Popover>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>終了日</Label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button variant="outline" className="w-full justify-start text-left text-sm">
                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                    {endDate ? endDate.toLocaleDateString("ja-JP", { month: "short", day: "numeric" }) : "選択"}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0">
                                                <Calendar mode="single" selected={endDate} onSelect={setEndDate} />
                                            </PopoverContent>
                                        </Popover>
                                    </div>
                                </div>
                                {startDate && <p className="text-xs text-muted-foreground">{getDeadlineText()}</p>}
                                <div className="space-y-2">
                                    <Label htmlFor="destination">外泊先</Label>
                                    <input
                                        id="destination"
                                        className="w-full rounded-md border px-3 py-2 text-sm"
                                        value={destination}
                                        onChange={(e) => setDestination(e.target.value)}
                                        placeholder="外泊先の住所を入力してください"
                                    />
                                </div>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="space-y-3 rounded-md border p-4 bg-muted/50">
                        {requestType === "meal" ? (
                            <>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">食事種別:</span>
                                    <span className="font-medium">
                                        {mealType === "breakfast" ? "朝食" : mealType === "lunch" ? "昼食" : "夕食"}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">対象日:</span>
                                    <span className="font-medium">{formatDate(date)}</span>
                                </div>
                                <div className="text-sm">
                                    <div className="text-muted-foreground mb-1">理由:</div>
                                    <div className="font-medium">{reason}</div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">外泊種別:</span>
                                    <span className="font-medium">{stayType === "weekend" ? "休日外泊" : "特別外泊"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">期間:</span>
                                    <span className="font-medium">
                                        {formatDate(startDate)} 〜 {formatDate(endDate)}
                                    </span>
                                </div>
                                <div className="text-sm">
                                    <div className="text-muted-foreground mb-1">外泊先:</div>
                                    <div className="font-medium">{destination}</div>
                                </div>
                            </>
                        )}
                    </div>
                )}

                <DialogFooter>
                    {step === "form" ? (
                        <>
                            <Button variant="outline" onClick={handleClose}>
                                キャンセル
                            </Button>
                            <Button onClick={handleSubmit} disabled={!validateForm()}>
                                確認画面へ
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button variant="outline" onClick={() => setStep("form")}>
                                戻る
                            </Button>
                            <Button onClick={handleSubmit}>申請する</Button>
                        </>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
