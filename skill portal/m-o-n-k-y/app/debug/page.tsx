"use client"

import { useAuth } from "@/lib/auth-context"
import { usePathname } from "next/navigation"

export default function DebugPage() {
  const { user, isLoading } = useAuth()
  const pathname = usePathname()

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Debug Info</h1>
      
      <div className="space-y-2 p-4 bg-slate-900 rounded">
        <p><strong>Pathname:</strong> {pathname}</p>
        <p><strong>User Logged In:</strong> {user ? "YES" : "NO"}</p>
        <p><strong>User ID:</strong> {user?.id || "N/A"}</p>
        <p><strong>User Name:</strong> {user?.name || "N/A"}</p>
        <p><strong>User Role:</strong> {user?.role || "N/A"}</p>
        <p><strong>Auth Loading:</strong> {isLoading ? "YES" : "NO"}</p>
      </div>

      <div className="space-y-2 p-4 bg-slate-900 rounded">
        <p><strong>localStorage auth-user:</strong></p>
        <pre className="text-xs overflow-auto max-h-40">
          {typeof window !== "undefined" ? JSON.stringify(JSON.parse(localStorage.getItem("auth-user") || "{}"), null, 2) : "N/A"}
        </pre>
      </div>
    </div>
  )
}
