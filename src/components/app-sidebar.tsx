"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
// import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
// import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import DsLogo from "@/assets/ds_logo.svg?react"

// This is sample data.
const data = {
  user: {
    name: "濱﨑 巧光",
    email: "s24153@tokyo.kosen-ac.jp",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: AudioWaveform,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "ホーム",
      url: "/dashboard",
      icon: SquareTerminal,
      isActive: true,
      items: [
        { title: "ダッシュボード", url: "/dashboard" },
        { title: "ポイント履歴", url: "/point-log" },
      ],
    },
    {
      title: "申請",
      url: "/requests",
      icon: Bot,
      items: [
        { title: "申請一覧", url: "/requests" },
      ],
    },
    {
      title: "掲示板",
      url: "/board",
      icon: BookOpen,
      items: [
        { title: "スレッド", url: "/board" },
      ],
    },
    {
      title: "カレンダー・お知らせ",
      url: "/calendar",
      icon: Frame,
      items: [
        { title: "カレンダー・お知らせ", url: "/calendar" },
      ],
    },
    {
      title: "その他",
      url: "/print",
      icon: Settings2,
      items: [
        { title: "Webプリント", url: "/print" },
        { title: "図書", url: "/library" },
        { title: "設定", url: "/settings" },
      ],
    },
  ],
  projects: [
    { title: "プロジェクト Alpha", url: "/projects/alpha", icon: PieChart },
    { title: "プロジェクト Beta", url: "/projects/beta", icon: Frame },
    { title: "プロジェクト Gamma", url: "/projects/gamma", icon: Map },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        {/* <TeamSwitcher teams={data.teams} /> */}

        <div className="flex px-2 py-1 h-10 overflow-hidden min-w-0">
          <DsLogo className="block max-h-full w-full h-auto" aria-label="DS ロゴ" />
        </div>

      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
