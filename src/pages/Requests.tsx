import { useState } from "react"
import { RequestFormDialog } from "@/components/request-form-dialog"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type RequestType = "meal" | "stay" | null

interface Request {
    id: number
    type: "meal" | "stay"
    subType: string
    targetDate: string
    status: "pending" | "approved" | "rejected"
    reason?: string
    destination?: string
    createdAt: string
}

export default function Requests() {
    const [formOpen, setFormOpen] = useState(false)
    const [requestType, setRequestType] = useState<RequestType>(null)
    const [detailOpen, setDetailOpen] = useState(false)
    const [selectedRequest, setSelectedRequest] = useState<Request | null>(null)

    // モックデータ
    const requests: Request[] = [
        { id: 1, type: "meal", subType: "夕食", targetDate: "2025-11-23", status: "pending", reason: "家族の用事", createdAt: "2025-11-20" },
        { id: 2, type: "stay", subType: "休日外泊", targetDate: "2025-11-24 〜 2025-11-25", status: "approved", destination: "東京都渋谷区...", createdAt: "2025-11-18" },
        { id: 3, type: "meal", subType: "朝食", targetDate: "2025-11-22", status: "approved", reason: "体調不良", createdAt: "2025-11-19" },
        { id: 4, type: "stay", subType: "特別外泊", targetDate: "2025-12-01 〜 2025-12-03", status: "rejected", destination: "大阪府...", createdAt: "2025-11-15" },
        { id: 5, type: "meal", subType: "昼食", targetDate: "2025-11-21", status: "approved", reason: "授業の実習", createdAt: "2025-11-17" },
        { id: 6, type: "meal", subType: "夕食", targetDate: "2025-11-20", status: "approved", reason: "部活動の遠征", createdAt: "2025-11-16" },
    ]

    const handleNewRequest = (type: RequestType) => {
        setRequestType(type)
        setFormOpen(true)
    }

    const handleViewDetail = (request: Request) => {
        setSelectedRequest(request)
        setDetailOpen(true)
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "pending":
                return <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-xs text-amber-800">申請中</span>
            case "approved":
                return <span className="inline-flex items-center rounded-md bg-green-100 px-2 py-0.5 text-xs text-green-800">承認済</span>
            case "rejected":
                return <span className="inline-flex items-center rounded-md bg-red-100 px-2 py-0.5 text-xs text-red-800">却下</span>
            default:
                return null
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold">申請履歴</h1>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleNewRequest("meal")}>
                        欠食届
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleNewRequest("stay")}>
                        外泊届
                    </Button>
                </div>
            </div>

            <div className="rounded-xl border bg-background">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>種類</TableHead>
                            <TableHead>対象日/期間</TableHead>
                            <TableHead>ステータス</TableHead>
                            <TableHead>申請日</TableHead>
                            <TableHead className="text-right">操作</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {requests.map((request) => (
                            <TableRow key={request.id}>
                                <TableCell className="font-medium">{request.subType}</TableCell>
                                <TableCell>{request.targetDate}</TableCell>
                                <TableCell>{getStatusBadge(request.status)}</TableCell>
                                <TableCell className="text-muted-foreground text-sm">{request.createdAt}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm" onClick={() => handleViewDetail(request)}>
                                        詳細
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <RequestFormDialog open={formOpen} onOpenChange={setFormOpen} requestType={requestType} />

            <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>申請詳細</DialogTitle>
                        <DialogDescription>申請ID: {selectedRequest?.id}</DialogDescription>
                    </DialogHeader>
                    {selectedRequest && (
                        <div className="space-y-3 rounded-md border p-4 bg-muted/50">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">種別:</span>
                                <span className="font-medium">{selectedRequest.subType}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">対象日:</span>
                                <span className="font-medium">{selectedRequest.targetDate}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">ステータス:</span>
                                {getStatusBadge(selectedRequest.status)}
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">申請日:</span>
                                <span className="font-medium">{selectedRequest.createdAt}</span>
                            </div>
                            {selectedRequest.reason && (
                                <div className="text-sm">
                                    <div className="text-muted-foreground mb-1">理由:</div>
                                    <div className="font-medium">{selectedRequest.reason}</div>
                                </div>
                            )}
                            {selectedRequest.destination && (
                                <div className="text-sm">
                                    <div className="text-muted-foreground mb-1">外泊先:</div>
                                    <div className="font-medium">{selectedRequest.destination}</div>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}
