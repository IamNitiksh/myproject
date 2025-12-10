"use client"

import { useEffect, useState } from "react"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import BracketsIcon from "@/components/icons/brackets"
import { formatDistanceToNow } from "date-fns"

export default function EmployerApplicationsPage() {
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)

  const fetchApplications = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/applications`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      })
      const data = await res.json()
      // Expect data.applications or data
      setApplications(data.applications || data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

  const updateStatus = async (applicationId: string, status: string) => {
    setBusyId(applicationId)
    try {
      const body: any = { applicationId, status }
      if (status === "interview_scheduled") {
        const when = prompt("Enter interview date/time (e.g. 2025-12-10 14:00)")
        const link = prompt("Enter interview link (optional)")
        if (!when) return alert("Interview date/time is required")
        body.interviewDate = when
        if (link) body.interviewLink = link
      }

      const res = await fetch(`/api/applications`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to update application")
      }

      await fetchApplications()
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error")
    } finally {
      setBusyId(null)
    }
  }

  return (
    <DashboardPageLayout
      header={{
        title: "Applications",
        description: "Review applications for your jobs",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-4">
        <Card className="p-4">
          {loading ? (
            <p>Loading...</p>
          ) : applications.length === 0 ? (
            <p className="text-muted-foreground">No applications yet.</p>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <Card key={app._id || app.id} className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <img src={app.applicant?.avatar || "/placeholder.svg"} alt={app.applicant?.name} className="w-10 h-10 rounded" />
                        <div>
                          <h4 className="font-semibold">{app.applicant?.name || app.applicantName}</h4>
                          <p className="text-sm text-muted-foreground">Applied for: {app.jobTitle || app.job?.title}</p>
                        </div>
                      </div>
                      <p className="text-sm mt-3">{app.coverLetter || app.note || "No cover letter provided."}</p>
                    </div>

                    <div className="text-right flex flex-col items-end gap-3">
                      <div>
                        <p className="text-sm text-muted-foreground">{app.status?.toUpperCase()}</p>
                        <p className="text-xs text-muted-foreground">{app.appliedAt ? formatDistanceToNow(new Date(app.appliedAt), { addSuffix: true }) : "--"}</p>
                      </div>

                      <div className="flex flex-col gap-2">
                        { (app.resumeUrl || app.applicant?.resume?.url) && (
                          <a href={app.resumeUrl || app.applicant?.resume?.url} target="_blank" rel="noreferrer">
                            <Button size="sm" variant="outline">View Resume</Button>
                          </a>
                        )}
                        <Button size="sm" onClick={() => updateStatus(app._id || app.id, "interview_scheduled")} disabled={busyId === (app._id || app.id)}>
                          Schedule Interview
                        </Button>
                        <Button size="sm" onClick={() => updateStatus(app._id || app.id, "offer_sent")} disabled={busyId === (app._id || app.id)}>
                          Send Offer
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => updateStatus(app._id || app.id, "rejected")} disabled={busyId === (app._id || app.id)}>
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
