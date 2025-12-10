"use client"

import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import BracketsIcon from "@/components/icons/brackets"
import { Star, MapPin, Search } from "lucide-react"
import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import type { User } from "@/types/job-portal"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [allSkills, setAllSkills] = useState<string[]>([])

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (searchQuery) params.append("q", searchQuery)
        if (selectedSkill) params.append("skills", selectedSkill)
        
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
  }, [searchQuery, selectedSkill])

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        // This should be a separate endpoint in a real app
        const response = await fetch(`/api/users`)
        if (!response.ok) {
          throw new Error("Failed to fetch skills")
        }
        const data = await response.json()
        const skillsSet = new Set<string>()
        data.users.forEach((user: User) => {
          (user.skills as unknown as string[]).forEach((skill: string) => skillsSet.add(skill))
        })
        setAllSkills(Array.from(skillsSet).sort())
      } catch (err) {
        console.error(err)
      }
    }
    fetchSkills()
  }, [])

  return (
    <DashboardPageLayout
      header={{
        title: "Search Talent",
        description: `${users.length} professionals found`,
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Search Bar */}
        <Card className="p-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, title, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </Card>

        {/* Skill Filters */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Filter by Skill</h3>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedSkill === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSkill(null)}
            >
              All Skills
            </Button>
            {allSkills.map((skill) => (
              <Button
                key={skill}
                variant={selectedSkill === skill ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSkill(selectedSkill === skill ? null : skill)}
              >
                {skill}
              </Button>
            ))}
          </div>
        </Card>

        {/* Results */}
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : users.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No professionals found matching your criteria.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {users.map((user) => (
              <Card key={user.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt={user.name}
                    className="w-16 h-16 rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1">
                    <Link href={`/profiles/${user.id}`}>
                      <h3 className="font-semibold hover:text-primary transition-colors">{user.name}</h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mb-2">{user.title}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                        <span className="text-xs font-semibold">{user.rating}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">({user.totalJobs} projects)</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <MapPin className="w-3 h-3" />
                  {user.location}
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{user.bio}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {(user.skills as unknown as string[]).slice(0, 3).map((skill) => (
                    <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                      {skill}
                    </span>
                  ))}
                  {(user.skills as unknown as string[]).length > 3 && (
                    <span className="text-xs px-2 py-1 text-muted-foreground">+{ (user.skills as unknown as string[]).length - 3} more</span>
                  )}
                </div>

                <div className="flex gap-2">
                  <Link href={`/profiles/${user.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      View Profile
                    </Button>
                  </Link>
                  <Button size="sm" className="flex-1">
                    Hire
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardPageLayout>
  )
}
