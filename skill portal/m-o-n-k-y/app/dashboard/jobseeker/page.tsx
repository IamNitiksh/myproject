"use client"

import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import BracketsIcon from "@/components/icons/brackets"
import { Star, AlertCircle, CheckCircle2, Clock, DollarSign } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useState, useEffect } from "react"
import type { IApplication } from "@/models/Application"
import type { IUser } from "@/models/User"

export default function JobSeekerDashboard() {
  const { user, token } = useAuth()
  const [applications, setApplications] = useState<IApplication[]>([])
  const [currentUser, setCurrentUser] = useState<IUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user?.id) {
      const fetchData = async () => {
        setLoading(true)
        setError(null)
        try {
          const [applicationsResponse, userResponse] = await Promise.all([
            fetch(`/api/users/${user.id}/applications`, {
              headers: { Authorization: `Bearer ${token}` },
            }),
            fetch(`/api/users/${user.id}`, {
              headers: { Authorization: `Bearer ${token}` },
            }),
          ])

          if (!applicationsResponse.ok || !userResponse.ok) {
            throw new Error("Failed to fetch dashboard data")
          }

          const [applicationsData, userData] = await Promise.all([
            applicationsResponse.json(),
            userResponse.json(),
          ])

          setApplications(applicationsData.applications)
          setCurrentUser(userData.user)
        } catch (err) {
          setError(err instanceof Error ? err.message : "An unknown error occurred")
        } finally {
          setLoading(false)
        }
      }

      fetchData()
    }
  }, [user, token])

  if (!user || (currentUser && currentUser.role !== "student")) {
    return (
      <DashboardPageLayout
        header={{
          title: "Dashboard",
          description: "Job Seeker Profile",
          icon: BracketsIcon,
        }}
      >
        <div className="text-center py-12">
          <p className="text-muted-foreground">Access denied.</p>
        </div>
      </DashboardPageLayout>
    )
  }
  
  if (loading) {
    return (
        <DashboardPageLayout header={{ title: "My Dashboard", icon: BracketsIcon }}>
            <div className="text-center py-12">
                <p className="text-muted-foreground">Loading...</p>
            </div>
        </DashboardPageLayout>
    )
  }

  if (error) {
    return (
        <DashboardPageLayout header={{ title: "My Dashboard", icon: BracketsIcon }}>
            <div className="text-center py-12">
                <p className="text-red-500">{error}</p>
            </div>
        </DashboardPageLayout>
    )
  }
  
  if (!currentUser) {
      return null
  }

  const pendingOffers = applications.filter((o) => o.status === "applied" || o.status === "reviewing")
  const acceptedOffers = applications.filter((o) => o.status === "accepted")

  return (
    <DashboardPageLayout
      header={{
        title: "My Dashboard",
        description: "Manage your profile and opportunities",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Profile Summary */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-display mb-2">{currentUser.name}</h2>
              <p className="text-muted-foreground mb-4">{currentUser.profile?.bio}</p>
              <div className="flex gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">TOTAL PROJECTS</p>
                  <p className="text-lg font-semibold">{acceptedOffers.length}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">RATING</p>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <p className="text-lg font-semibold">N/A</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">HOURLY RATE</p>
                  <p className="text-lg font-semibold">N/A</p>
                </div>
              </div>
            </div>
            <div className="text-center">
              <img
                src={currentUser.profile?.resumeUrl || "/placeholder.svg"}
                alt={currentUser.name}
                className="w-20 h-20 rounded-lg mb-4"
              />
              <Button size="sm" variant="outline">
                <Link href={`/profile`}>Edit Profile</Link>
              </Button>
            </div>
          </div>
        </Card>

        {/* Opportunities Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Pending Offers</h3>
              <AlertCircle className="w-5 h-5 text-warning" />
            </div>
            <p className="text-3xl font-semibold mb-2">{pendingOffers.length}</p>
            <p className="text-xs text-muted-foreground">Awaiting your response</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Active Projects</h3>
              <CheckCircle2 className="w-5 h-5 text-success" />
            </div>
            <p className="text-3xl font-semibold mb-2">{acceptedOffers.length}</p>
            <p className="text-xs text-muted-foreground">In progress</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Skills</h3>
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-semibold mb-2">{currentUser.skills?.length}</p>
            <p className="text-xs text-muted-foreground">Listed on your profile</p>
          </Card>
        </div>

        {/* Pending Offers */}
        {pendingOffers.length > 0 && (
          <div>
            <h3 className="text-xl font-display mb-4">Pending Offers</h3>
            <div className="space-y-4">
              {pendingOffers.map((application) => {
                const job = application.job as any
                const fromUser = job.company as any
                return (
                  <Card key={application._id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-lg mb-1">{job.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">from {fromUser?.name}</p>
                        <p className="text-sm mb-4">{job.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4" />
                          <span className="font-semibold">${job.budget}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Posted on {new Date(job.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button className="flex-1">Accept Offer</Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Decline
                      </Button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Active Projects */}
        {acceptedOffers.length > 0 && (
          <div>
            <h3 className="text-xl font-display mb-4">Active Projects</h3>
            <div className="space-y-4">
              {acceptedOffers.map((application) => {
                const job = application.job as any
                const fromUser = job.company as any
                return (
                  <Card key={application._id} className="p-6 border-success/50">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle2 className="w-5 h-5 text-success" />
                          <h4 className="font-semibold text-lg">{job.title}</h4>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">Working with {fromUser?.name}</p>
                        <p className="text-sm mb-4">{job.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4" />
                          <span className="font-semibold">${job.budget}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      Send Message
                    </Button>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {pendingOffers.length === 0 && acceptedOffers.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No offers yet. Start by sharing your profile!</p>
            <Button>
              <Link href="/search">Browse Opportunities</Link>
            </Button>
          </Card>
        )}
      </div>
    </DashboardPageLayout>
  )
}
