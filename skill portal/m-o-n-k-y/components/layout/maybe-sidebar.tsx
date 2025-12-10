"use client"

import React from "react"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { MobileHeader } from "@/components/dashboard/mobile-header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import Widget from "@/components/dashboard/widget"
import Notifications from "@/components/dashboard/notifications"
import Chat from "@/components/chat"
import { MobileChat } from "@/components/chat/mobile-chat"
import mockDataJson from "@/mock.json"
import type { MockData } from "@/types/dashboard"

const mockData = mockDataJson as MockData

const ROUTES_WITH_SIDEBAR = ["/jobs", "/applications", "/talent", "/messages", "/inbox", "/search", "/profiles"]

export default function MaybeSidebar({ children }: { children: React.ReactNode }) {
  const { user } = useAuth() as any
  const pathname = usePathname() || "/"

  const shouldShowSidebar = Boolean(
    user && ROUTES_WITH_SIDEBAR.some((r) => pathname === r || pathname.startsWith(r + "/")),
  )

  if (!shouldShowSidebar) {
    return <div className="w-full max-w-6xl mx-auto px-6">{children}</div>
  }

  return (
    <>
      <MobileHeader mockData={mockData} />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gap lg:px-sides">
        <div className="hidden lg:block col-span-2 top-0 relative">
          <DashboardSidebar />
        </div>

        <div className="col-span-1 lg:col-span-7">{children}</div>

        <div className="col-span-3 hidden lg:block">
          <div className="space-y-gap py-sides min-h-screen max-h-screen sticky top-0 overflow-clip">
            <Widget widgetData={mockData.widgetData} />
            <Notifications initialNotifications={mockData.notifications} />
            <Chat />
          </div>
        </div>
      </div>

      <MobileChat />
    </>
  )
}
