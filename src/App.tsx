import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "@/pages/Dashboard"
import Requests from "@/pages/Requests"
import Board from "@/pages/Board"
import Print from "@/pages/Print"
import Library from "@/pages/Library"
import Settings from "@/pages/Settings"
import PointLog from "@/pages/PointLog"
import Calendar from "@/pages/Calendar"
import Account from "@/pages/Account"
import BottomTab from "@/components/bottom-tab"
import { Toaster } from "@/components/ui/sonner"

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/board" element={<Board />} />
            <Route path="/print" element={<Print />} />
            <Route path="/library" element={<Library />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/account" element={<Account />} />
            <Route path="/point-log" element={<PointLog />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="*" element={<div className="p-4">Not Found</div>} />
          </Routes>
        </div>
        <BottomTab />
      </SidebarInset>
      <Toaster />
    </SidebarProvider>
  )
}