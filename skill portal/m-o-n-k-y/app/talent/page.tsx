"use client"

import { useState, useMemo, useEffect } from "react"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import BracketsIcon from "@/components/icons/brackets"
import { Star, MapPin, Filter, X } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import type { JobPortalData, User } from "@/types/job-portal" // Assuming User type is defined here

export default function TalentPage() {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [minRating, setMinRating] = useState(0)
  const [maxRate, setMaxRate] = useState(200)
  const [availableOnly, setAvailableOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (searchQuery) params.append("q", searchQuery)
        if (selectedSkills.length > 0) params.append("skills", selectedSkills.join(","))
        if (minRating > 0) params.append("minRating", String(minRating))
        if (maxRate < 200) params.append("maxRate", String(maxRate))
        if (availableOnly) params.append("isAvailable", "true")
        
        const response = await fetch(`/api/users?${params.toString()}`)
        if (!response.ok) {
          throw new Error("Failed to fetch users")
        }
        const data = await response.json()
        setUsers(data.users)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [searchQuery, selectedSkills, minRating, maxRate, availableOnly])

  // Check if current user is employer
  const isEmployer = !!currentUser && (currentUser.userType === 'employer' || (currentUser as any).role === 'company' || (currentUser as any).role === 'admin')

  // Get all unique skills from users
  const allSkills = useMemo(() => {
    const skillsSet = new Set<string>()
    users.forEach((user) => {
        (user.skills as unknown as string[]).forEach((skill) => skillsSet.add(skill))
    })
    return Array.from(skillsSet).sort()
  }, [users])


  const toggleSkillFilter = (skill: string) => {
    setSelectedSkills((prev) => (prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]))
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedSkills([])
    setMinRating(0)
    setMaxRate(200)
    setAvailableOnly(false)
  }

  const hasActiveFilters =
    searchQuery !== "" || selectedSkills.length > 0 || minRating > 0 || maxRate < 200 || availableOnly

  return (
    <DashboardPageLayout
      header={{
        title: "Find Talent",
        description: "Search and filter talented professionals",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Search Bar */}
        <Card className="p-6">
          <div className="flex gap-3">
            <Input
              placeholder="Search by name, title, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>
        </Card>

        {/* Filters Panel */}
        {showFilters && (
          <Card className="p-6 bg-secondary/30">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Filter by Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {allSkills.map((skill) => (
                    <Badge
                      key={skill}
                      onClick={() => toggleSkillFilter(skill)}
                      className="cursor-pointer"
                      variant={selectedSkills.includes(skill) ? "default" : "outline"}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-semibold block mb-2">Minimum Rating</label>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    value={minRating}
                    onChange={(e) => setMinRating(Number.parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">{minRating.toFixed(1)} ⭐</p>
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">Max Hourly Rate</label>
                  <input
                    type="range"
                    min="0"
                    max="300"
                    step="5"
                    value={maxRate}
                    onChange={(e) => setMaxRate(Number.parseInt(e.target.value))}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">${maxRate}/hr</p>
                </div>

                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={availableOnly}
                      onChange={(e) => setAvailableOnly(e.target.checked)}
                      className="w-4 h-4 rounded border-border"
                    />
                    <span className="text-sm font-semibold">Available Now</span>
                  </label>
                </div>
              </div>

              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters} className="w-full gap-2 bg-transparent">
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              )}
            </div>
          </Card>
        )}

        {/* Results */}
        <div className="space-y-4">
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : (
                <>
                    <p className="text-sm text-muted-foreground">
                        Found <span className="font-semibold text-foreground">{users.length}</span> professionals
                    </p>

                    {users.length === 0 ? (
                        <Card className="p-8 text-center">
                        <p className="text-muted-foreground mb-4">No professionals found matching your criteria</p>
                        <Button onClick={clearFilters} variant="outline">
                            Reset Filters
                        </Button>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {users.map((user) => (
                            <Card key={user.id} className="p-6 hover:shadow-lg transition-shadow flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3 flex-1">
                                <img
                                    src={user.avatar || "/placeholder.svg"}
                                    alt={user.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-sm truncate">{user.name}</h3>
                                    <p className="text-xs text-muted-foreground truncate">{user.title}</p>
                                </div>
                                </div>
                                <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                                <span className="text-sm font-semibold">{user.rating}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                                <MapPin className="w-3 h-3" />
                                {user.location}
                            </div>

                            <p className="text-xs text-muted-foreground line-clamp-2 mb-4 flex-1">{user.bio}</p>

                            <div className="mb-4">
                                <p className="text-xs font-semibold text-primary mb-2">${user.hourlyRate}/hr</p>
                                <div className="flex flex-wrap gap-1">
                                {(user.skills as unknown as string[]).slice(0, 3).map((skill) => (
                                    <Badge key={skill} variant="secondary" className="text-xs">
                                    {skill}
                                    </Badge>
                                ))}
                                {(user.skills as unknown as string[]).length > 3 && (
                                    <Badge variant="outline" className="text-xs">
                                    +{(user.skills as unknown as string[]).length - 3}
                                    </Badge>
                                )}
                                </div>
                            </div>

                            <div className="flex gap-2 pt-4 border-t border-border">
                                <Link href={`/profiles/${user.id}`} className="flex-1">
                                <Button size="sm" variant="outline" className="w-full bg-transparent">
                                    View Profile
                                </Button>
                                </Link>
                                {isEmployer && (
                                <Link href={`/hire/${user.id}`} className="flex-1">
                                    <Button size="sm" className="w-full">
                                    Hire
                                    </Button>
                                </Link>
                                )}
                            </div>
                            </Card>
                        ))}
                        </div>
                    )}
                </>
            )}
        </div>
      </div>
    </DashboardPageLayout>
  )
}
