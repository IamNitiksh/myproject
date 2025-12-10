"use client"

import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import BracketsIcon from "@/components/icons/brackets"
import { Star, MapPin, Clock, Award } from "lucide-react"
import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import type { User } from "@/types/job-portal"

export default function UserProfile() {
  const params = useParams()
  const userId = params.id as string
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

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

  if (loading) {
    return (
      <DashboardPageLayout header={{ title: "Profile", icon: BracketsIcon }}>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </DashboardPageLayout>
    )
  }
  
  if (error) {
    return (
      <DashboardPageLayout header={{ title: "Profile", icon: BracketsIcon }}>
        <div className="text-center py-12">
          <p className="text-red-500">{error}</p>
        </div>
      </DashboardPageLayout>
    )
  }

  if (!user) {
    return (
      <DashboardPageLayout
        header={{
          title: "Profile",
          description: "User not found",
          icon: BracketsIcon,
        }}
      >
        <div className="text-center py-12">
          <p className="text-muted-foreground">This profile doesn't exist.</p>
        </div>
      </DashboardPageLayout>
    )
  }

  return (
    <DashboardPageLayout
      header={{
        title: user.name,
        description: user.title,
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Profile Header */}
        <Card className="p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-24 h-24 rounded-lg" />
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-display mb-2">{user.name}</h1>
                  <p className="text-lg text-muted-foreground mb-4">{user.title}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(user.rating) ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-semibold">{user.rating} rating</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 max-w-2xl">{user.bio}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">LOCATION</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="font-semibold text-sm">{user.location}</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">HOURLY RATE</p>
                  <p className="font-semibold text-sm">${user.hourlyRate}/hr</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">PROJECTS</p>
                  <p className="font-semibold text-sm">{user.totalJobs}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">MEMBER</p>
                  <p className="font-semibold text-sm">{new Date(user.joinDate).getFullYear()}</p>
                </div>
              </div>

              {user.userType === "jobseeker" && (
                <div className="flex gap-3">
                  <Button>Send Offer</Button>
                  <Button variant="outline">Message</Button>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Skills Section */}
        {user.skills.length > 0 && (
          <Card className="p-6">
            <h2 className="text-xl font-display mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(user.skills as unknown as string[]).map((skill) => (
                <span
                  key={skill}
                  className="text-sm px-3 py-1 bg-primary/10 text-primary rounded-full font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        )}

        {/* Availability Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">Availability</h3>
              <p className="text-sm text-muted-foreground">
                {user.isAvailable ? "Available for new projects" : "Currently unavailable"}
              </p>
            </div>
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                user.isAvailable ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${user.isAvailable ? "bg-success" : "bg-destructive"}`} />
            </div>
          </div>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
