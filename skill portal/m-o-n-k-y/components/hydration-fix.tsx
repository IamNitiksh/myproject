"use client"

import { useEffect } from "react"

export default function HydrationFix() {
  useEffect(() => {
    // Suppress console errors related to hydration mismatches caused by browser extensions
    // that modify the HTML element before React hydrates
    const originalError = console.error
    console.error = function (...args: any[]) {
      const errorMsg = args[0]?.toString?.() || ""
      if (
        errorMsg.includes("Hydration mismatch") ||
        errorMsg.includes("did not match the client") ||
        errorMsg.includes("crxlauncher")
      ) {
        // Silently ignore extension-related hydration mismatches
        return
      }
      originalError.apply(console, args)
    }

    return () => {
      console.error = originalError
    }
  }, [])

  return null
}
