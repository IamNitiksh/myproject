"use client"

import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import BracketsIcon from "@/components/icons/brackets"
import { Users, Send, CheckCircle2, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useState, useEffect } from "react"
import type { IJob } from "@/models/Job"
import type { IUser } from "@/models/User"

export default function EmployerDashboard() {
  const { user, token } = useAuth()
  const [offers, setOffers] = useState<IJob[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user?.id) {
      const fetchOffers = async () => {
        setLoading(true)
        setError(null)
        try {
          const response = await fetch(`/api/users/${user.id}/offers`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          if (!response.ok) {
            throw new Error("Failed to fetch offers")
          }
          const data = await response.json()
          setOffers(data.jobs)
        } catch (err) {
          setError(err instanceof Error ? err.message : "An unknown error occurred")
        } finally {
          setLoading(false)
        }
      }

      fetchOffers()
    }
  }, [user, token])

  if (!user || (user as unknown as IUser).role !== "company") {
    return (
      <DashboardPageLayout
        header={{
          title: "Dashboard",
          description: "Employer Profile",
          icon: BracketsIcon,
        }}
      >
        <div className="text-center py-12">
          <p className="text-muted-foreground">Access denied.</p>
        </div>
      </DashboardPageLayout>
    )
  }

  const pendingOffers = offers.filter((o) => o.status === "pending")
  const acceptedOffers = offers.filter((o) => o.status === "accepted")
  const totalOffersValue = offers.reduce((sum, offer) => sum + (parseInt(offer.budget || '0')), 0)
  
  if (loading) {
    return (
        <DashboardPageLayout header={{ title: "Employer Dashboard", icon: BracketsIcon }}>
            <div className="text-center py-12">
                <p className="text-muted-foreground">Loading...</p>
            </div>
        </DashboardPageLayout>
    )
  }

  if (error) {
    return (
        <DashboardPageLayout header={{ title: "Employer Dashboard", icon: BracketsIcon }}>
            <div className="text-center py-12">
                <p className="text-red-500">{error}</p>
            </div>
        </DashboardPageLayout>
    )
  }

  return (
    <DashboardPageLayout
      header={{
        title: "Employer Dashboard",
        description: "Manage your hiring activities",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">TOTAL OFFERS</p>
                <p className="text-2xl font-semibold">{offers.length}</p>
              </div>
              <Send className="w-8 h-8 text-primary/50" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">PENDING</p>
                <p className="text-2xl font-semibold">{pendingOffers.length}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-warning/50" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">ACCEPTED</p>
                <p className="text-2xl font-semibold">{acceptedOffers.length}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-success/50" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">TOTAL BUDGET</p>
                <p className="text-2xl font-semibold">${(totalOffersValue / 1000).toFixed(0)}k</p>
              </div>
              <Users className="w-8 h-8 text-primary/50" />
            </div>
          </Card>
        </div>

        {/* Active Hires */}
        {acceptedOffers.length > 0 && (
          <div>
            <h3 className="text-xl font-display mb-4">Active Hires</h3>
            <div className="space-y-4">
              {acceptedOffers.map((offer) => {
                const toUser = offer.company as unknown as IUser
                return (
                  <Card key={offer._id} className="p-6 border-success/50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <img
                            src={toUser?.profile?.resumeUrl || "/placeholder.svg"}
                            alt={toUser?.name}
                            className="w-8 h-8 rounded"
                          />
                          <div>
                            <h4 className="font-semibold">{offer.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {toUser?.name} • {toUser?.profile?.bio}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{offer.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold mb-2">${offer.budget}</p>
                        <span className="text-xs px-2 py-1 bg-success/10 text-success rounded">ACTIVE</span>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        Message
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        View Profile
                      </Button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Pending Offers */}
        {pendingOffers.length > 0 && (
          <div>
            <h3 className="text-xl font-display mb-4">Pending Responses</h3>
            <div className="space-y-4">
              {pendingOffers.map((offer) => {
                const toUser = offer.company as unknown as IUser
                return (
                  <Card key={offer._id} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <img
                            src={toUser?.profile?.resumeUrl || "/placeholder.svg"}
                            alt={toUser?.name}
                            className="w-8 h-8 rounded"
                          />
                          <div>
                            <h4 className="font-semibold">{offer.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {toUser?.name} • {toUser?.profile?.bio}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{offer.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold mb-2">${offer.budget}</p>
                        <span className="text-xs px-2 py-1 bg-warning/10 text-warning rounded">PENDING</span>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        Withdraw
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        View Profile
                      </Button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {offers.length === 0 && (
          <Card className="p-12 text-center">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No offers sent yet. Start by finding talented professionals!</p>
            <Button>
              <Link href="/search">Find Talent</Link>
            </Button>
          </Card>
        )}

        {/* Quick Actions */}
        <Card className="p-6 bg-primary/5">
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="w-full bg-transparent">
              <Link href="/search" className="w-full">Browse Professionals</Link>
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              <Link href="/dashboard/employer/post-job" className="w-full">Post a Job</Link>
            </Button>
          </div>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
