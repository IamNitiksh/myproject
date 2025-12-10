"use client"

import { useState, useEffect, useMemo } from "react"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import BracketsIcon from "@/components/icons/brackets"
import { MapPin, DollarSign, Briefcase, ChevronRight, Loader2 } from "lucide-react"
import Link from "next/link"
import type { Job } from "@/types/job"

const SKILL_OPTIONS = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Java",
  "Go",
  "Rust",
  "AWS",
  "Docker",
  "Kubernetes",
  "MongoDB",
  "PostgreSQL",
  "GraphQL",
  "REST API",
  "Machine Learning",
  "DevOps",
  "UI Design",
  "Product Management",
]

const LEVELS = ["Entry", "Mid", "Senior", "Lead", "Executive"]

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  // Filters
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [location, setLocation] = useState("")
  const [budgetRange, setBudgetRange] = useState<[number, number]>([0, 100000])
  const [level, setLevel] = useState("")

  const limit = 12

  useEffect(() => {
    fetchJobs()
  }, [page, selectedSkills, location, budgetRange, level])

  const fetchJobs = async () => {
    setIsLoading(true)
    setError("")

    try {
      const params = new URLSearchParams()
      params.append("page", page.toString())
      params.append("limit", limit.toString())

      if (selectedSkills.length > 0) {
        params.append("skills", selectedSkills.join(","))
      }
      if (location) {
        params.append("location", location)
      }
      if (budgetRange) {
        params.append("minBudget", budgetRange[0].toString())
        params.append("maxBudget", budgetRange[1].toString())
      }
      if (level) {
        params.append("level", level)
      }

      const response = await fetch(`/api/jobs?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch jobs")
      }

      const data = await response.json()
      setJobs(data.jobs || [])
      setTotal(data.total || 0)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    )
    setPage(1)
  }

  const handleClearFilters = () => {
    setSearchQuery("")
    setSelectedSkills([])
    setLocation("")
    setBudgetRange([0, 100000])
    setLevel("")
    setPage(1)
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <DashboardPageLayout
      header={{
        title: "Jobs",
        description: "Find opportunities that match your skills",
        icon: BracketsIcon,
      }}
    >
      <div className="space-y-6">
        {/* Filters Panel */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Filters</h3>
            {(searchQuery || selectedSkills.length > 0 || location || level || budgetRange[0] > 0 || budgetRange[1] < 100000) && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearFilters}
              >
                Clear All
              </Button>
            )}
          </div>

          <div className="space-y-6">
            {/* Search */}
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <Input
                id="search"
                placeholder="Search by title or company..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPage(1)
                }}
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., San Francisco or Remote"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value)
                  setPage(1)
                }}
              />
            </div>

            {/* Level */}
            <div className="space-y-2">
              <Label htmlFor="level">Experience Level</Label>
              <Select
                value={level}
                onValueChange={(value) => {
                  setLevel(value)
                  setPage(1)
                }}
              >
                <SelectTrigger id="level">
                  <SelectValue placeholder="All Levels" />
                </SelectTrigger>
                <SelectContent>
                  {LEVELS.map((lv) => (
                    <SelectItem key={lv} value={lv}>
                      {lv}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Budget Range */}
            <div className="space-y-3">
              <Label>Budget Range: ${budgetRange[0].toLocaleString()} - ${budgetRange[1].toLocaleString()}</Label>
              <Slider
                defaultValue={[0, 100000]}
                min={0}
                max={100000}
                step={1000}
                value={budgetRange}
                onValueChange={(value) => {
                  setBudgetRange([value[0], value[1]])
                  setPage(1)
                }}
              />
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <Label>Skills</Label>
              <div className="flex flex-wrap gap-2">
                {SKILL_OPTIONS.map((skill) => (
                  <Badge
                    key={skill}
                    variant={
                      selectedSkills.includes(skill) ? "default" : "outline"
                    }
                    className="cursor-pointer"
                    onClick={() => toggleSkill(skill)}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {jobs.length > 0 ? (page - 1) * limit + 1 : 0} -{" "}
              {Math.min(page * limit, total)} of {total} jobs
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : error ? (
            <Card className="p-12 text-center">
              <p className="text-destructive mb-4">{error}</p>
              <Button onClick={fetchJobs}>Try Again</Button>
            </Card>
          ) : jobs.length === 0 ? (
            <Card className="p-12 text-center">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">
                No jobs found matching your filters.
              </p>
              <Button variant="outline" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/jobs/post/${job.id}`}
                  className="block group"
                >
                  <Card className="p-6 h-full hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                            {job.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {job.company || "Company"} • {job.location}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {job.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {job.skillsRequired
                          .slice(0, 3)
                          .map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="text-xs"
                            >
                              {skill}
                            </Badge>
                          ))}
                        {job.skillsRequired.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{job.skillsRequired.length - 3}
                          </Badge>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-3 border-t text-sm">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <DollarSign className="w-4 h-4" />
                            <span className="font-medium">
                              ${job.budget.toLocaleString()}
                            </span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {job.level}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <div className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </div>
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardPageLayout>
  )
}
