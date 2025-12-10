"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Users,
  Building2,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Target,
  Clock,
  CheckCircle,
} from "lucide-react"
import type { IUser } from "@/models/User"
import type { IJob } from "@/models/Job"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [users, setUsers] = useState<IUser[]>([])
  const [jobs, setJobs] = useState<IJob[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const [usersResponse, jobsResponse] = await Promise.all([
          fetch("/api/users"),
          fetch("/api/jobs"),
        ])

        if (!usersResponse.ok || !jobsResponse.ok) {
          throw new Error("Failed to fetch data")
        }

        const [usersData, jobsData] = await Promise.all([
          usersResponse.json(),
          jobsResponse.json(),
        ])

        setUsers(usersData.users)
        setJobs(jobsData.jobs)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Calculate stats
  const totalUsers = users.length
  const jobSeekers = users.filter((u) => u.role === "student").length
  const employers = users.filter((u) => u.role === "company").length
  const totalOffers = jobs.length
  const activeOffers = jobs.filter((o) => o.status === "pending").length
  const acceptedOffers = jobs.filter((o) => o.status === "accepted").length
  const totalRevenue = acceptedOffers * 250 // Simulated revenue

  // Chart data
  const userGrowthData = [
    { month: "Jan", seekers: 120, employers: 45 },
    { month: "Feb", seekers: 145, employers: 52 },
    { month: "Mar", seekers: 180, employers: 68 },
    { month: "Apr", seekers: 215, employers: 75 },
    { month: "May", seekers: 250, employers: 88 },
    { month: "Jun", seekers: 290, employers: 105 },
  ]

  const offerStatusData = [
    { name: "Pending", value: activeOffers, color: "#4703a8" },
    { name: "Accepted", value: acceptedOffers, color: "#00b894" },
    { name: "Rejected", value: jobs.filter((o) => o.status === "rejected").length, color: "#d63031" },
  ]

  const platformStats = [
    { label: "Total Users", value: totalUsers, icon: Users, color: "from-primary/20 to-primary/5" },
    {
      label: "Job Seekers",
      value: jobSeekers,
      icon: Users,
      color: "from-cyan-500/20 to-cyan-500/5",
      subtext: "Professionals",
    },
    {
      label: "Employers",
      value: employers,
      icon: Building2,
      color: "from-success/20 to-success/5",
      subtext: "Companies",
    },
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "from-warning/20 to-warning/5",
      subtext: "This month",
    },
  ]

  const offerStats = [
    { label: "Active Offers", value: activeOffers, trend: "up", change: "+12%" },
    { label: "Accepted", value: acceptedOffers, trend: "up", change: "+8%" },
    { label: "Pending Responses", value: activeOffers - acceptedOffers, trend: "down", change: "-3%" },
    {
      label: "Success Rate",
      value: `${totalOffers > 0 ? Math.round((acceptedOffers / totalOffers) * 100) : 0}%`,
      trend: "up",
      change: "+5%",
    },
  ]
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl max-md:text-2xl font-display font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive platform analytics and management</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 border-b border-border pb-4 overflow-x-auto">
          {[
            { id: "overview", label: "Overview", icon: Activity },
            { id: "users", label: "Users", icon: Users },
            { id: "offers", label: "Offers", icon: Target },
            { id: "revenue", label: "Revenue", icon: DollarSign },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {platformStats.map((stat, idx) => (
                <Card key={idx} className={`p-6 border border-primary/10 bg-gradient-to-br ${stat.color}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                      {stat.subtext && <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>}
                    </div>
                    <stat.icon className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                </Card>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* User Growth Chart */}
              <Card className="p-6 border border-primary/10 lg:col-span-2">
                <h2 className="font-display font-bold mb-6">User Growth</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid stroke="var(--color-border)" />
                    <XAxis stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "var(--color-card)", border: `1px solid var(--color-border)` }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="seekers" stroke="var(--color-primary)" strokeWidth={2} />
                    <Line type="monotone" dataKey="employers" stroke="var(--color-success)" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Offer Status */}
              <Card className="p-6 border border-primary/10">
                <h2 className="font-display font-bold mb-6">Offer Status</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={offerStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value">
                      {offerStatusData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "var(--color-card)", border: `1px solid var(--color-border)` }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Offer KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {offerStats.map((stat, idx) => (
                <Card key={idx} className="p-6 border border-primary/10">
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <div className="flex items-end justify-between">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div
                      className={`flex items-center gap-1 text-xs font-semibold ${
                        stat.trend === "up" ? "text-success" : "text-destructive"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3" />
                      )}
                      {stat.change}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-6">
            {/* User List */}
            <Card className="border border-primary/10 overflow-hidden">
              <div className="p-6 border-b border-border">
                <h2 className="font-display font-bold">All Users</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Rating</th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {users.slice(0, 8).map((user) => (
                      <tr key={user._id} className="hover:bg-secondary/30 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <img
                              src={user.profile?.resumeUrl || "/placeholder.svg"}
                              alt={user.name}
                              className="w-8 h-8 rounded-full"
                            />
                            <span className="font-semibold text-sm">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded-full ${
                              user.role === "student"
                                ? "bg-primary/20 text-primary"
                                : "bg-success/20 text-success"
                            }`}
                          >
                            {user.role === "student" ? "Seeker" : "Employer"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{user.profile?.location}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded-full ${
                              user.profile?.isAvailable ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {user.profile?.isAvailable ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold">{user.rating}⭐</td>
                        <td className="px-6 py-4 text-right">
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Offers Tab */}
        {activeTab === "offers" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: "Total Offers", value: totalOffers, icon: Target },
                { label: "Pending", value: activeOffers, icon: Clock },
                { label: "Accepted", value: acceptedOffers, icon: CheckCircle },
                {
                  label: "Conversion",
                  value: `${totalOffers > 0 ? Math.round((acceptedOffers / totalOffers) * 100) : 0}%`,
                  icon: TrendingUp,
                },
              ].map((stat, idx) => (
                <Card key={idx} className="p-6 border border-primary/10">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <stat.icon className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                </Card>
              ))}
            </div>

            {/* Offers List */}
            <Card className="border border-primary/10 overflow-hidden">
              <div className="p-6 border-b border-border">
                <h2 className="font-display font-bold">Recent Offers</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">From</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">To</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Budget</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {jobs.slice(0, 8).map((job) => (
                      <tr key={job._id} className="hover:bg-secondary/30 transition">
                        <td className="px-6 py-4 text-sm font-semibold">{(job.company as IUser)?.name}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">N/A</td>
                        <td className="px-6 py-4 text-sm font-semibold">${job.budget}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded-full ${
                              job.status === "pending"
                                ? "bg-primary/20 text-primary"
                                : job.status === "accepted"
                                  ? "bg-success/20 text-success"
                                  : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {job.status?.charAt(0).toUpperCase() + job.status?.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {new Date(job.createdAt as Date).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Revenue Tab */}
        {activeTab === "revenue" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  label: "Total Revenue",
                  value: `$${totalRevenue.toLocaleString()}`,
                  trend: "+$5,200",
                  color: "from-success/20 to-success/5",
                },
                {
                  label: "This Month",
                  value: `$${Math.floor(totalRevenue / 6).toLocaleString()}`,
                  trend: "+12%",
                  color: "from-primary/20 to-primary/5",
                },
                { label: "Avg per Offer", value: "$250", trend: "+$25", color: "from-warning/20 to-warning/5" },
              ].map((stat, idx) => (
                <Card key={idx} className={`p-6 border border-primary/10 bg-gradient-to-br ${stat.color}`}>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <div className="flex items-end justify-between">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs font-semibold text-success">{stat.trend}</p>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-6 border border-primary/10">
              <h2 className="font-display font-bold mb-6">Revenue Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userGrowthData}>
                  <CartesianGrid stroke="var(--color-border)" />
                  <XAxis stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "var(--color-card)", border: `1px solid var(--color-border)` }}
                  />
                  <Bar dataKey="seekers" fill="var(--color-primary)" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
