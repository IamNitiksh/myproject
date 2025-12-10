"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import BracketsIcon from "@/components/icons/brackets"
import { useAuth } from "@/lib/auth-context"

export default function JobDetailPage() {
  const params = useParams()
  const id = params?.id
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [job, setJob] = useState<any | null>(null)
  const [loading, setLoading] = useState(false)
  const [applying, setApplying] = useState(false)
  const [coverLetter, setCoverLetter] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (!id) return
    let mounted = true
    setLoading(true)
    fetch(`/api/jobs?id=${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return
        // API returns { jobs, total, ... } or single job depending implementation
        const j = data.job || (Array.isArray(data.jobs) ? data.jobs[0] : null)
        setJob(j || data)
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
    return () => {
      mounted = false
    }
  }, [id])

  const handleApply = async () => {
    setMessage("")
    if (isLoading) return
    if (!user) {
      router.push(`/auth?redirect=/jobs/${id}`)
      return
    }
    if (user.role !== "jobseeker") {
      setMessage("Only jobseekers can apply to jobs. Please switch to a jobseeker account or sign up as jobseeker.")
      return
    }

    setApplying(true)
    try {
      const stored = typeof window !== "undefined" ? localStorage.getItem("user") : null
      const parsed = stored ? JSON.parse(stored) : {}
      const resume = parsed?.resume?.url

      const res = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({
          jobId: id,
          coverLetter,
          resumeUrl: resume,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to apply")
      }

      setMessage("Application submitted successfully")
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setApplying(false)
    }
  }

  return (
    <DashboardPageLayout
      header={{
        title: job ? job.title : "Job",
        description: job ? job.company?.name || job.location : "Job details",
        icon: BracketsIcon,
      }}
    >
      <div className="max-w-3xl">
        <Card className="p-6">
          {loading ? (
            <p>Loading...</p>
          ) : !job ? (
            <p className="text-muted-foreground">Job not found.</p>
          ) : (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">{job.title}</h2>
                <p className="text-sm text-muted-foreground">{job.company?.name} • {job.location}</p>
              </div>

              <div className="prose max-w-none">
                <p>{job.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Skills Required</p>
                  <div className="flex gap-2 flex-wrap">
                    {job.skillsRequired?.map((s: string) => (
                      <span key={s} className="px-3 py-1 bg-primary/10 rounded-full text-sm">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Budget</p>
                  <p className="font-semibold">{job.budgetType === 'hourly' ? `$${job.budget}/hr` : `$${job.budget}`}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cover">Cover Letter (optional)</Label>
                <Textarea id="cover" value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} rows={4} />
              </div>

              {message && <p className="text-sm text-muted-foreground">{message}</p>}

              <div className="flex gap-3">
                <Button onClick={handleApply} disabled={applying} className="flex-1">
                  {applying ? "Applying..." : "Apply Now"}
                </Button>
                <Button variant="outline" onClick={() => router.back()}>
                  Back
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
