"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"

export default function AdminDashboardPage() {
  const router = useRouter()
  const { user, isLoading, isAdmin, isSuperAdmin } = useAuth()
  const [stats, setStats] = useState({ users: 0, jobs: 0, companies: 0, applications: 0 })

  useEffect(() => {
    if (!isLoading && !user) router.push("/")
  }, [isLoading, user, router])

  useEffect(() => {
    // Load counts from localStorage (mock)
    const usersRaw = localStorage.getItem("users")
    const jobsRaw = localStorage.getItem("job-postings")
    const companiesRaw = localStorage.getItem("companies")
    const appsRaw = localStorage.getItem("applications")
    setStats({
      users: usersRaw ? JSON.parse(usersRaw).length : 0,
      jobs: jobsRaw ? JSON.parse(jobsRaw).length : 0,
      companies: companiesRaw ? JSON.parse(companiesRaw).length : 0,
      applications: appsRaw ? JSON.parse(appsRaw).length : 0,
    })
  }, [])

  if (!isAdmin() && !isSuperAdmin()) {
    return (
      <DashboardPageLayout header={{ title: "Admin", description: "Access denied" }}>
        <Card className="p-6">
          <h3 className="font-semibold">Access Denied</h3>
          <p className="text-sm text-muted-foreground mt-2">You must be an admin to view this page.</p>
        </Card>
      </DashboardPageLayout>
    )
  }

  return (
    <DashboardPageLayout header={{ title: "Admin Dashboard", description: "Overview and quick actions" }}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <h4 className="text-sm text-muted-foreground">Users</h4>
          <div className="text-2xl font-bold">{stats.users}</div>
        </Card>
        <Card className="p-4">
          <h4 className="text-sm text-muted-foreground">Jobs</h4>
          <div className="text-2xl font-bold">{stats.jobs}</div>
        </Card>
        <Card className="p-4">
          <h4 className="text-sm text-muted-foreground">Companies</h4>
          <div className="text-2xl font-bold">{stats.companies}</div>
        </Card>
        <Card className="p-4">
          <h4 className="text-sm text-muted-foreground">Applications</h4>
          <div className="text-2xl font-bold">{stats.applications}</div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6">
          <h3 className="font-semibold mb-3">User Management</h3>
          <p className="text-sm text-muted-foreground">Quick access to user management and role changes.</p>
          <div className="mt-4">
            <Button onClick={() => router.push("/admin/users")}>Manage Users</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-3">Site Actions</h3>
          <p className="text-sm text-muted-foreground">Administration actions for site state (mock).</p>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" onClick={() => {
              localStorage.removeItem("job-postings");
              alert("Cleared job postings (mock)")
            }}>Clear Jobs</Button>
            <Button variant="destructive" onClick={() => {
              if (!confirm("Remove all companies and jobs? This is irreversible in mock data.")) return
              localStorage.removeItem("companies");
              localStorage.removeItem("job-postings");
              alert("Cleared companies and jobs (mock)")
            }}>Wipe Companies & Jobs</Button>
          </div>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
