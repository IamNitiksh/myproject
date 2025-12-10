"use client"

import { useAuth } from "@/lib/auth-context"
import { redirect } from "next/navigation"
import { useState, useEffect } from "react"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import BracketsIcon from "@/components/icons/brackets"
import { Star, MapPin, Edit2 } from "lucide-react"
import Link from "next/link"
import type { User } from "@/types/job-portal"

export default function ProfilePage() {
  const { user } = useAuth()
  const [userProfile, setUserProfile] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user?.id) {
      const fetchUserProfile = async () => {
        setLoading(true)
        setError(null)
        try {
          const response = await fetch(`/api/users/${user.id}`)
          if (!response.ok) {
            throw new Error("Failed to fetch user profile")
          }
          const data = await response.json()
          setUserProfile(data.user)
        } catch (err) {
          setError(err instanceof Error ? err.message : "An unknown error occurred")
        } finally {
          setLoading(false)
        }
      }

      fetchUserProfile()
    }
  }, [user])

  if (!user) {
    redirect("/auth")
  }

  if (loading) {
    return <DashboardPageLayout header={{ title: "My Profile" }}><p>Loading...</p></DashboardPageLayout>
  }

  if (error) {
    return <DashboardPageLayout header={{ title: "My Profile" }}><p className="text-red-500">{error}</p></DashboardPageLayout>
  }
  
  if (!userProfile) {
    return <DashboardPageLayout header={{ title: "My Profile" }}><p>Profile not found.</p></DashboardPageLayout>
  }

  return (
    <DashboardPageLayout
      header={{
        title: "My Profile",
        description: "Manage your professional information and skills",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Profile Header */}
        <Card className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-6">
              <img
                src={userProfile.avatar || "/placeholder.svg"}
                alt={userProfile.name}
                className="w-24 h-24 rounded-lg object-cover"
              />
              <div>
                <h1 className="text-3xl font-display mb-2">{userProfile.name}</h1>
                <p className="text-lg text-primary mb-2">{userProfile.title}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span>{userProfile.rating} rating</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{userProfile.location}</span>
                  </div>
                  <span>{userProfile.totalJobs} jobs completed</span>
                </div>
                <p className="text-sm text-muted-foreground max-w-2xl">{userProfile.bio}</p>
              </div>
            </div>
            <Link href="/profile/edit">
              <Button className="gap-2">
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </Button>
            </Link>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm mb-2">Hourly Rate</p>
            <p className="text-2xl font-semibold">${userProfile.hourlyRate}/hr</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm mb-2">Member Since</p>
            <p className="text-sm font-semibold">{new Date(userProfile.joinDate).toLocaleDateString()}</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm mb-2">Availability</p>
            <Badge variant={userProfile.isAvailable ? "default" : "secondary"}>
              {userProfile.isAvailable ? "Available" : "Not Available"}
            </Badge>
          </Card>
        </div>

        {/* Skills Section */}
        <Card className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display">Skills & Endorsements</h2>
            <Link href="/profile/edit?tab=skills">
              <Button variant="outline" size="sm">
                Manage Skills
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {(userProfile.skills as unknown as string[]).map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
