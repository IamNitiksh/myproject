"use client"

import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BracketsIcon from "@/components/icons/brackets"
import { CheckCircle2, Clock, XCircle, MessageSquare } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useState, useEffect } from "react"
import type { IJob } from "@/models/Job"
import type { IUser } from "@/models/User"

export default function ApplicationsPage() {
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

  const pendingOffers = offers.filter((o) => o.status === "pending")
  const acceptedOffers = offers.filter((o) => o.status === "accepted")
  const rejectedOffers = offers.filter((o) => o.status === "rejected")

  const OfferCard = ({ offer, status }: { offer: IJob; status: string }) => {
    const toUser = offer.company as unknown as IUser
    const statusConfig = {
      pending: {
        icon: Clock,
        color: "text-warning",
        bgColor: "bg-warning/10",
        label: "Pending",
      },
      accepted: {
        icon: CheckCircle2,
        color: "text-success",
        bgColor: "bg-success/10",
        label: "Accepted",
      },
      rejected: {
        icon: XCircle,
        color: "text-destructive",
        bgColor: "bg-destructive/10",
        label: "Rejected",
      },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    const Icon = config.icon

    return (
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <img src={toUser?.profile?.resumeUrl || "/placeholder.svg"} alt={toUser?.name} className="w-12 h-12 rounded-lg" />
            <div>
              <h4 className="font-semibold mb-1">{offer.title}</h4>
              <Link href={`/profiles/${toUser?._id}`}>
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {toUser?.name} • {toUser?.profile?.bio}
                </p>
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className={`flex items-center gap-2 ${config.bgColor} px-3 py-1 rounded`}>
              <Icon className={`w-4 h-4 ${config.color}`} />
              <span className={`text-sm font-semibold ${config.color}`}>{config.label}</span>
            </div>
            <p className="text-sm font-semibold">${offer.budget}</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{offer.description}</p>

        <p className="text-xs text-muted-foreground mb-4">Sent on {new Date(offer.createdAt as string).toLocaleDateString()}</p>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <MessageSquare className="w-4 h-4 mr-2" />
            Message
          </Button>
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            View Profile
          </Button>
        </div>
      </Card>
    )
  }
  
  if(loading) {
      return (
          <DashboardPageLayout header={{ title: "Applications", icon: BracketsIcon }}>
              <div className="text-center py-12">
                  <p className="text-muted-foreground">Loading...</p>
              </div>
          </DashboardPageLayout>
      )
  }
  
    if(error) {
        return (
            <DashboardPageLayout header={{ title: "Applications", icon: BracketsIcon }}>
                <div className="text-center py-12">
                    <p className="text-red-500">{error}</p>
                </div>
            </DashboardPageLayout>
        )
    }

  return (
    <DashboardPageLayout
      header={{
        title: "Applications",
        description: "Track all your job offers and applications",
        icon: BracketsIcon,
      }}
    >
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All ({offers.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingOffers.length})</TabsTrigger>
          <TabsTrigger value="accepted">Accepted ({acceptedOffers.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejectedOffers.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {offers.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground mb-4">No offers sent yet.</p>
              <Button>
                <Link href="/search">Find Candidates</Link>
              </Button>
            </Card>
          ) : (
            offers.map((offer) => <OfferCard key={offer._id} offer={offer} status={offer.status as string} />)
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingOffers.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No pending offers.</p>
            </Card>
          ) : (
            pendingOffers.map((offer) => <OfferCard key={offer._id} offer={offer} status="pending" />)
          )}
        </TabsContent>

        <TabsContent value="accepted" className="space-y-4">
          {acceptedOffers.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No accepted offers yet.</p>
            </Card>
          ) : (
            acceptedOffers.map((offer) => <OfferCard key={offer._id} offer={offer} status="accepted" />)
          )}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {rejectedOffers.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No rejected offers.</p>
            </Card>
          ) : (
            rejectedOffers.map((offer) => <OfferCard key={offer._id} offer={offer} status="rejected" />)
          )}
        </TabsContent>
      </Tabs>
    </DashboardPageLayout>
  )
}
