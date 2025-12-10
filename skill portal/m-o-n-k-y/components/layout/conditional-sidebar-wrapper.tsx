"use client"

import React, { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { SidebarProvider } from "@/components/ui/sidebar"
import { MobileHeader } from "@/components/dashboard/mobile-header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import mockDataJson from "@/mock.json"
import type { MockData } from "@/types/dashboard"
import Widget from "@/components/dashboard/widget"
import Notifications from "@/components/dashboard/notifications"
import Chat from "@/components/chat"
import { MobileChat } from "@/components/chat/mobile-chat"
import { useAuth } from "@/lib/auth-context"

const mockData = mockDataJson as MockData

// Pages that should NOT show sidebars (public/landing pages)
const NO_SIDEBAR_ROUTES = [
  "/",
  "/features",
  "/enterprise",
  "/team",
  "/roadmap",
  "/about",
  "/policy",
  "/contact",
  "/auth",
  "/contact-company",
]

// Pages that SHOULD show sidebars (protected/authenticated routes)
const WITH_SIDEBAR_ROUTES = [
  "/dashboard",
  "/search",
  "/applications",
  "/talent",
  "/messages",
  "/inbox",
  "/profile",
  "/company",
  "/jobs",
  "/admin",
  "/hire",
]

export default function ConditionalSidebarWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, isLoading } = useAuth() as any
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Normalize pathname (strip common locale prefixes like /en/*) and guard undefined
  const normalizedPath = (() => {
    if (!pathname) return ""
    // strip leading locale like /en/ or /fr/ if present (two letters)
    const maybeStripped = pathname.replace(/^\/[a-z]{2}(?=\/)/i, "")
    return maybeStripped
  })()

  const matchRoute = (route: string) => {
    if (!normalizedPath) return false
    if (route === "/") return normalizedPath === "/"
    // match if path starts with route or contains route as a segment
    return normalizedPath === route || normalizedPath.startsWith(route + "/") || normalizedPath.startsWith(route)
  }

  // Check if current route should show sidebars (protected routes)
  const shouldShowSidebars = WITH_SIDEBAR_ROUTES.some((route) => matchRoute(route))

  // Check if current route should hide sidebars (public routes)
  const shouldHideSidebars = NO_SIDEBAR_ROUTES.some((route) => matchRoute(route))

  // If not mounted yet, render children without layout
  if (!mounted) {
    return <>{children}</>
  }

  // If this is a public route, just render children without sidebars
  if (shouldHideSidebars) {
    return <>{children}</>
  }

  // If this is a protected route
  if (shouldShowSidebars) {
    // Show sidebar layout with or without full dashboard
    // (if user not logged in, they'll still see the layout but redirected by page logic)
    return (
      <SidebarProvider>
        {/* Mobile Header */}
        <MobileHeader mockData={mockData} />

        {/* Desktop Layout */}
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

        {/* Mobile Chat */}
        <MobileChat />
      </SidebarProvider>
    )
  }

  // Default: render without sidebars
  return <>{children}</>
}
