"use client"

import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BracketsIcon from "@/components/icons/brackets"
import { MessageCircle } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import type { IJob } from "@/models/Job"
import type { IUser } from "@/models/User"

export default function HiringAdminPage() {
  const [jobs, setJobs] = useState<IJob[]>([])
  const [users, setUsers] = useState<IUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const [jobsResponse, usersResponse] = await Promise.all([
          fetch("/api/jobs"),
          fetch("/api/users"),
        ])

        if (!jobsResponse.ok || !usersResponse.ok) {
          throw new Error("Failed to fetch data")
        }

        const [jobsData, usersData] = await Promise.all([
          jobsResponse.json(),
          usersResponse.json(),
        ])

        setJobs(jobsData.jobs)
        setUsers(usersData.users)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const allOffers = jobs.map((job) => {
    const fromUser = users.find((u) => u._id === job.company)
    // The 'toUser' logic is not clear from the data models. 
    // This will be left as is for now, and should be addressed when the data model is improved.
    const toUser = users.find((u) => u._id === job.company)
    return { ...job, fromUser, toUser }
  })

  const pendingOffers = allOffers.filter((o) => o.status === "pending")
  const acceptedOffers = allOffers.filter((o) => o.status === "accepted")
  const rejectedOffers = allOffers.filter((o) => o.status === "rejected")
  const completedOffers = allOffers.filter((o) => o.status === "completed")

  const stats = [
    {
      label: "Total Offers",
      value: allOffers.length,
      icon: "📋",
      color: "text-blue-500",
    },
    {
      label: "Pending",
      value: pendingOffers.length,
      icon: "⏳",
      color: "text-yellow-500",
    },
    {
      label: "Accepted",
      value: acceptedOffers.length,
      icon: "✅",
      color: "text-green-500",
    },
    {
      label: "Rejected",
      value: rejectedOffers.length,
      icon: "❌",
      color: "text-red-500",
    },
  ]

  const OfferCard = ({ offer, showActions = true }: any) => (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4 flex-1">
          <img
            src={offer.toUser?.profile?.resumeUrl || "/placeholder.svg"}
            alt={offer.toUser?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold mb-1">{offer.title}</h3>
            <p className="text-sm text-muted-foreground mb-2">{offer.toUser?.name}</p>
            <p className="text-xs text-muted-foreground line-clamp-2">{offer.description}</p>
          </div>
        </div>
        <Badge variant={offer.status === "pending" ? "outline" : offer.status === "accepted" ? "default" : "secondary"}>
          {offer.status}
        </Badge>
      </div>

      <div className="flex items-center justify-between text-sm mb-4 pb-4 border-b border-border">
        <span className="font-semibold text-primary">${offer.budget}</span>
        <span className="text-muted-foreground">{new Date(offer.createdAt).toLocaleDateString()}</span>
      </div>

      {showActions && (
        <div className="flex gap-2">
          <Link href={`/profiles/${offer.toUser?._id}`} className="flex-1">
            <Button size="sm" variant="outline" className="w-full bg-transparent">
              View Profile
            </Button>
          </Link>
          <Link href={`/messages?user=${offer.toUser?._id}`} className="flex-1">
            <Button size="sm" className="w-full gap-2">
              <MessageCircle className="w-4 h-4" />
              Message
            </Button>
          </Link>
        </div>
      )}
    </Card>
  )
  
    if (loading) {
        return (
            <DashboardPageLayout header={{ title: "Hiring Dashboard", icon: BracketsIcon }}>
                <div className="text-center py-12">
                    <p className="text-muted-foreground">Loading...</p>
                </div>
            </DashboardPageLayout>
        )
    }
    
    if (error) {
        return (
            <DashboardPageLayout header={{ title: "Hiring Dashboard", icon: BracketsIcon }}>
                <div className="text-center py-12">
                    <p className="text-red-500">{error}</p>
                </div>
            </DashboardPageLayout>
        )
    }

  return (
    <DashboardPageLayout
      header={{
        title: "Hiring Dashboard",
        description: "Manage job offers and hiring process",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-muted-foreground font-semibold">{stat.label}</p>
                <span className="text-xl">{stat.icon}</span>
              </div>
              <p className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Offers Management */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display">Job Offers</h2>
            <Link href="/talent">
              <Button>Find Talent</Button>
            </Link>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="all">All ({allOffers.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({pendingOffers.length})</TabsTrigger>
              <TabsTrigger value="accepted">Accepted ({acceptedOffers.length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({completedOffers.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {allOffers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No offers yet</p>
              ) : (
                allOffers.map((offer) => <OfferCard key={offer._id} offer={offer} />)
              )}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              {pendingOffers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No pending offers</p>
              ) : (
                pendingOffers.map((offer) => <OfferCard key={offer._id} offer={offer} />)
              )}
            </TabsContent>

            <TabsContent value="accepted" className="space-y-4">
              {acceptedOffers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No accepted offers</p>
              ) : (
                acceptedOffers.map((offer) => <OfferCard key={offer._id} offer={offer} />)
              )}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedOffers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No completed offers</p>
              ) : (
                completedOffers.map((offer) => <OfferCard key={offer._id} offer={offer} />)
              )}
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
