"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"

type UserItem = {
  id: string
  name: string
  email: string
  userType?: string
  role?: string
  createdAt?: string
}

export default function AdminUsersPage() {
  const router = useRouter()
  const { user, isLoading, isAdmin, isSuperAdmin, setUserRole } = useAuth()
  const [users, setUsers] = useState<UserItem[]>([])

  useEffect(() => {
    if (!isLoading && !user) router.push("/")
  }, [isLoading, user, router])

  useEffect(() => {
    const raw = localStorage.getItem("users")
    setUsers(raw ? JSON.parse(raw) : [])
  }, [])

  const saveUsers = (next: UserItem[]) => {
    setUsers(next)
    localStorage.setItem("users", JSON.stringify(next))
  }

  const updateRole = (id: string, role: string) => {
    const next = users.map((u) => (u.id === id ? { ...u, role } : u))
    saveUsers(next)
    // If current user updated, reflect in session
    if (user && user.id === id && setUserRole) setUserRole(role as any)
  }

  const deactivate = (id: string) => {
    if (!confirm("Deactivate this user?")) return
    const next = users.filter((u) => u.id !== id)
    saveUsers(next)
  }

  if (!isAdmin() && !isSuperAdmin()) {
    return (
      <DashboardPageLayout header={{ title: "Admin - Users", description: "Access denied" }}>
        <Card className="p-6">
          <h3 className="font-semibold">Access Denied</h3>
          <p className="text-sm text-muted-foreground mt-2">You must be an admin to view this page.</p>
        </Card>
      </DashboardPageLayout>
    )
  }

  return (
    <DashboardPageLayout header={{ title: "User Management", description: "Manage users and roles" }}>
      <Card className="p-4">
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="text-left text-sm text-muted-foreground">
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Role</th>
                <th className="p-2">Joined</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="p-2">{u.name}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">
                    <select value={u.role || "user"} onChange={(e) => updateRole(u.id, e.target.value)} className="rounded px-2 py-1 border">
                      <option value="user">User</option>
                      <option value="company">Company</option>
                      <option value="admin">Admin</option>
                      <option value="superadmin">Super Admin</option>
                    </select>
                  </td>
                  <td className="p-2 text-sm text-muted-foreground">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "-"}</td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => router.push(`/profiles/${u.id}`)}>View</Button>
                      <Button variant="destructive" size="sm" onClick={() => deactivate(u.id)}>Deactivate</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardPageLayout>
  )
}
