"use client"

import { useState, useMemo, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Filter, X, MapPin, Star, DollarSign } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import type { User } from "@/types/job-portal"
import Link from "next/link"

export default function EnhancedSearchPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    skills: [] as string[],
    minRating: 0,
    location: "",
    minRate: 0,
    availability: "all" as string,
  })
  const [showFilters, setShowFilters] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState("")
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [allSkills, setAllSkills] = useState<string[]>([])
  const [allLocations, setAllLocations] = useState<string[]>([])

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (searchQuery) params.append("q", searchQuery)
        if (filters.skills.length > 0) params.append("skills", filters.skills.join(","))
        if (filters.minRating > 0) params.append("minRating", String(filters.minRating))
        if (filters.location) params.append("location", filters.location)
        if (filters.minRate > 0) params.append("maxRate", String(filters.minRate))
        if (filters.availability !== "all") params.append("isAvailable", String(filters.availability === "available"))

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
  }, [searchQuery, filters])
  
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // In a real app, these would be separate, more efficient endpoints
        const response = await fetch(`/api/users`)
        if (!response.ok) throw new Error("Failed to fetch initial data")
        const data = await response.json()
        const skillsSet = new Set<string>()
        const locationsSet = new Set<string>()
        data.users.forEach((user: User) => {
          (user.skills as unknown as string[]).forEach((skill: string) => skillsSet.add(skill));
          if (user.location) locationsSet.add(user.location);
        })
        setAllSkills(Array.from(skillsSet).sort())
        setAllLocations(Array.from(locationsSet).sort())
      } catch (err) {
        console.error(err)
      }
    }
    fetchInitialData()
  }, [])

  // Check if current user is employer
  const isEmployer = !!user && (user.userType === 'employer' || (user as any).role === 'company' || (user as any).role === 'admin')

  const handleAddSkill = (skill: string) => {
    if (!filters.skills.includes(skill)) {
      setFilters({
        ...filters,
        skills: [...filters.skills, skill],
      })
    }
    setSelectedSkill("")
  }

  const handleRemoveSkill = (skill: string) => {
    setFilters({
      ...filters,
      skills: filters.skills.filter((s) => s !== skill),
    })
  }

  const handleResetFilters = () => {
    setFilters({
      skills: [],
      minRating: 0,
      location: "",
      minRate: 0,
      availability: "all",
    })
    setSearchQuery("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4 max-md:py-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl max-md:text-2xl font-display font-bold mb-2">Find Talent</h1>
          <p className="text-muted-foreground">Search and filter professionals by skills, location, and more</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-md:gap-4">
          {/* Sidebar Filters */}
          <div className={`lg:col-span-1 ${showFilters ? "block" : "hidden lg:block"}`}>
            <Card className="p-6 border border-primary/10 sticky top-4 max-md:sticky-0">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-lg">Filters</h2>
                <button onClick={handleResetFilters} className="text-xs text-primary hover:underline">
                  Reset
                </button>
              </div>

              <div className="space-y-6">
                {/* Search Skills */}
                <div>
                  <label className="text-sm font-semibold block mb-3">Search Skills</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={selectedSkill}
                      onChange={(e) => setSelectedSkill(e.target.value)}
                      placeholder="Search skills..."
                      className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                    />
                  </div>

                  {/* Skill Suggestions */}
                  {selectedSkill && (
                    <div className="mt-2 bg-secondary/30 rounded-lg p-2 max-h-40 overflow-y-auto">
                      {allSkills
                        .filter((s) => s.toLowerCase().includes(selectedSkill.toLowerCase()))
                        .slice(0, 5)
                        .map((skill) => (
                          <button
                            key={skill}
                            onClick={() => handleAddSkill(skill)}
                            className="w-full text-left px-3 py-1 text-sm hover:bg-primary/10 rounded transition"
                          >
                            {skill}
                          </button>
                        ))}
                    </div>
                  )}

                  {/* Selected Skills */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {filters.skills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-1 px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold"
                      >
                        {skill}
                        <button onClick={() => handleRemoveSkill(skill)} className="hover:opacity-70">
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location Filter */}
                <div>
                  <label className="text-sm font-semibold block mb-3">Location</label>
                  <select
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  >
                    <option value="">All Locations</option>
                    {allLocations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Min Rating Filter */}
                <div>
                  <label className="text-sm font-semibold block mb-3">Minimum Rating</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max="5"
                      step="0.5"
                      value={filters.minRating}
                      onChange={(e) => setFilters({ ...filters, minRating: Number.parseFloat(e.target.value) })}
                      className="flex-1"
                    />
                    <span className="text-sm font-semibold min-w-fit">{filters.minRating.toFixed(1)} ★</span>
                  </div>
                </div>

                {/* Hourly Rate Filter */}
                <div>
                  <label className="text-sm font-semibold block mb-3">Min Hourly Rate</label>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <input
                      type="number"
                      min="0"
                      step="10"
                      value={filters.minRate}
                      onChange={(e) => setFilters({ ...filters, minRate: Number.parseInt(e.target.value) || 0 })}
                      placeholder="0"
                      className="flex-1 bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                    />
                  </div>
                </div>

                {/* Availability Filter */}
                <div>
                  <label className="text-sm font-semibold block mb-3">Availability</label>
                  <select
                    value={filters.availability}
                    onChange={(e) => setFilters({ ...filters, availability: e.target.value })}
                    className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  >
                    <option value="all">All</option>
                    <option value="available">Available</option>
                    <option value="not-available">Not Available</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Close button on mobile */}
            <Button
              onClick={() => setShowFilters(false)}
              className="w-full mt-4 lg:hidden bg-secondary hover:bg-secondary/80"
            >
              Done
            </Button>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <Card className="p-4 border border-primary/10 mb-6">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary/60 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, title, or skills..."
                  className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition"
                >
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </Card>

            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{users.length}</span>{" "}
                professional{users.length !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Results Grid */}
            <div className="space-y-4 max-md:space-y-3">
              {loading ? (
                <p>Loading...</p>
              ) : error ? (
                <p className="text-red-500">{error}</p>
              ) : users.length === 0 ? (
                <Card className="p-12 text-center border border-primary/10">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="font-semibold mb-2">No professionals found</h3>
                  <p className="text-muted-foreground text-sm">Try adjusting your filters or search query</p>
                </Card>
              ) : (
                users.map((user) => (
                  <Card
                    key={user.id}
                    className="p-6 max-md:p-4 border border-primary/10 hover:border-primary/30 transition"
                  >
                    <div className="flex items-start justify-between gap-4 max-md:flex-col">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-4 max-md:gap-3 mb-4">
                          <img
                            src={user.avatar || "/placeholder.svg"}
                            alt={user.name}
                            className="w-16 h-16 max-md:w-12 max-md:h-12 rounded-lg flex-shrink-0 object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg max-md:text-base font-semibold mb-1 truncate">{user.name}</h3>
                            <p className="text-sm text-primary font-semibold mb-2">{user.title}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                              <MapPin className="w-3 h-3" />
                              <span>{user.location}</span>
                              <span className="mx-1">•</span>
                              <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                              <span>
                                {user.rating} ({Math.floor(Math.random() * 100 + 50)} reviews)
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{user.bio}</p>

                        {/* Skills */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {(user.skills as unknown as string[]).slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full font-semibold"
                            >
                              {skill}
                            </span>
                          ))}
                          {(user.skills as unknown as string[]).length > 4 && (
                            <span className="text-xs px-2 py-1 bg-secondary text-muted-foreground rounded-full">
                              +{(user.skills as unknown as string[]).length - 4} more
                            </span>
                          )}
                        </div>

                        {/* Pricing & Availability */}
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-success" />
                            <span className="font-semibold">${user.hourlyRate}/hr</span>
                          </div>
                          <div
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              user.isAvailable ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {user.isAvailable ? "Available" : "Busy"}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 max-md:flex-col max-md:w-full">
                        <Link
                          href={`/profiles/${user.id}`}
                          className="px-4 py-2 border border-primary rounded-lg hover:bg-primary/10 transition font-semibold text-sm whitespace-nowrap max-md:text-center"
                        >
                          View Profile
                        </Link>
                        {isEmployer && (
                          <Link
                            href={`/hire/${user.id}`}
                            className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition font-semibold text-sm whitespace-nowrap max-md:text-center"
                          >
                            Hire Now
                          </Link>
                        )}
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
