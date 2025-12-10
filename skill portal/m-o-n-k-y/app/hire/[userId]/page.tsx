"use client"

import type React from "react"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import BracketsIcon from "@/components/icons/brackets"
import { Star, Award, DollarSign } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { Textarea } from "@/components/ui/textarea"
import type { User } from "@/types/job-portal"
import { useAuth } from "@/lib/auth-context"

export default function HireUserPage() {
  const params = useParams()
  const router = useRouter()
  const { token } = useAuth()
  const userId = params.userId as string

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [jobTitle, setJobTitle] = useState("")
  const [description, setDescription] = useState("")
  const [budget, setBudget] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (userId) {
      const fetchUser = async () => {
        setLoading(true)
        setError(null)
        try {
          const response = await fetch(`/api/users/${userId}`)
          if (!response.ok) {
            throw new Error("Failed to fetch user profile")
          }
          const data = await response.json()
          setUser(data.user)
        } catch (err) {
          setError(err instanceof Error ? err.message : "An unknown error occurred")
        } finally {
          setLoading(false)
        }
      }

      fetchUser()
    }
  }, [userId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: jobTitle,
          description,
          budget: parseInt(budget),
          company: user?.id, // This should be the employer's ID
          jobType: 'contract'
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create job offer")
      }

      router.push("/dashboard/employer")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
        <DashboardPageLayout header={{ title: "Send Offer", icon: BracketsIcon }}>
            <div className="text-center py-12">
                <p className="text-muted-foreground">Loading...</p>
            </div>
        </DashboardPageLayout>
    )
  }

  if (error) {
    return (
        <DashboardPageLayout header={{ title: "Send Offer", icon: BracketsIcon }}>
            <div className="text-center py-12">
                <p className="text-red-500">{error}</p>
            </div>
        </DashboardPageLayout>
    )
  }

  if (!user || user.userType !== "jobseeker") {
    return (
      <DashboardPageLayout
        header={{
          title: "Send Offer",
          description: "Create a job offer",
          icon: BracketsIcon,
        }}
      >
        <div className="text-center py-12">
          <p className="text-muted-foreground">User not found.</p>
        </div>
      </DashboardPageLayout>
    )
  }

  return (
    <DashboardPageLayout
      header={{
        title: `Send Offer to ${user.name}`,
        description: "Create a job opportunity",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6 max-w-3xl">
        {/* Candidate Profile Card */}
        <Card className="p-6">
          <div className="flex items-start gap-6">
            <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-20 h-20 rounded-lg" />
            <div className="flex-1">
              <h2 className="text-2xl font-display mb-1">{user.name}</h2>
              <p className="text-muted-foreground mb-4">{user.title}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">RATING</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-semibold">{user.rating}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">PROJECTS</p>
                  <p className="font-semibold">{user.totalJobs}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">LOCATION</p>
                  <p className="font-semibold text-sm">{user.location}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">RATE</p>
                  <p className="font-semibold">${user.hourlyRate}/hr</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Top Skills Preview */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Top Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(user.skills as unknown as string[]).slice(0, 4).map((skill) => (
              <div key={skill} className="flex items-start gap-3">
                <Award className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm">{skill}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Offer Form */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Create Job Offer</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Job Title</label>
              <Input
                placeholder="e.g., Senior React Developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Job Description</label>
              <Textarea
                placeholder="Describe the job, responsibilities, and requirements..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-32"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Budget ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="0"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting || !jobTitle || !description || !budget} className="flex-1">
                {isSubmitting ? "Sending..." : "Send Offer"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
