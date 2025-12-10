"use client"

import React, { useEffect } from "react"
import { createRoot } from "react-dom/client"
import MaybeSidebar from "@/components/layout/maybe-sidebar"

export default function MountMaybeSidebar({ children }: { children: React.ReactNode }) {
  // This component expects that app/layout.tsx renders a placeholder div with id __maybe_sidebar_root
  useEffect(() => {
    const rootEl = document.getElementById("__maybe_sidebar_root")
    if (!rootEl) return

    // We will render MaybeSidebar and move the existing children into it by re-rendering
    const root = createRoot(rootEl)
    root.render(<MaybeSidebar>{children}</MaybeSidebar>)

    return () => root.unmount()
  }, [children])

  // The real content will be rendered into the placeholder by the effect
  return null
}
