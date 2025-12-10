"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/lib/auth-context"
import BracketsIcon from "@/components/icons/brackets"
import { AlertCircle, CheckCircle2 } from "lucide-react"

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

export default function PostJobPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
    budgetType: "fixed",
    skills: [] as string[],
    location: "",
    level: "Mid",
    duration: "ongoing",
  })

  const [selectedSkill, setSelectedSkill] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Check authorization
  if (!isLoading && (!user || user.role !== "employer")) {
    return (
      <DashboardPageLayout
        header={{
          title: "Post Job",
          description: "Create a new job posting",
          icon: BracketsIcon,
        }}
      >
        <div className="text-center py-12">
          <Alert className="mb-4 bg-destructive/10">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Only employers can post jobs. Please log in as an employer.
            </AlertDescription>
          </Alert>
        </div>
      </DashboardPageLayout>
    )
  }

  const handleAddSkill = () => {
    if (selectedSkill && !formData.skills.includes(selectedSkill)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, selectedSkill],
      })
      setSelectedSkill("")
    }
  }

  const handleRemoveSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skill),
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    // Validation
    if (!formData.title.trim()) {
      setError("Job title is required")
      return
    }
    if (!formData.description.trim()) {
      setError("Job description is required")
      return
    }
    if (!formData.budget || isNaN(Number(formData.budget))) {
      setError("Valid budget is required")
      return
    }
    if (formData.skills.length === 0) {
      setError("At least one skill is required")
      return
    }
    if (!formData.location.trim()) {
      setError("Location is required")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          budget: Number(formData.budget),
          budgetType: formData.budgetType,
          skillsRequired: formData.skills,
          location: formData.location,
          level: formData.level,
          duration: formData.duration,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to create job posting")
      }

      const result = await response.json()
      setSuccess("Job posted successfully!")

      // Redirect to jobs page after 2 seconds
      setTimeout(() => {
        router.push("/dashboard/employer/jobs")
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <DashboardPageLayout
      header={{
        title: "Post a New Job",
        description: "Create and publish a job posting to find talented candidates",
        icon: BracketsIcon,
      }}
    >
      <div className="max-w-2xl">
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Alerts */}
            {error && (
              <Alert className="bg-destructive/10 border-destructive/20">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="bg-green-500/10 border-green-500/20">
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}

            {/* Job Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Senior React Developer"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                disabled={isSubmitting}
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Job Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe the role, responsibilities, and what success looks like..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                disabled={isSubmitting}
                rows={5}
              />
            </div>

            {/* Budget Section */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget *</Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="5000"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  disabled={isSubmitting}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="budgetType">Budget Type *</Label>
                <Select
                  value={formData.budgetType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, budgetType: value })
                  }
                  disabled={isSubmitting}
                >
                  <SelectTrigger id="budgetType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fixed">Fixed</SelectItem>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="range">Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Level and Duration */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="level">Level *</Label>
                <Select
                  value={formData.level}
                  onValueChange={(value) =>
                    setFormData({ ...formData, level: value })
                  }
                  disabled={isSubmitting}
                >
                  <SelectTrigger id="level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration *</Label>
                <Select
                  value={formData.duration}
                  onValueChange={(value) =>
                    setFormData({ ...formData, duration: value })
                  }
                  disabled={isSubmitting}
                >
                  <SelectTrigger id="duration">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                    <SelectItem value="1-3">1-3 Months</SelectItem>
                    <SelectItem value="3-6">3-6 Months</SelectItem>
                    <SelectItem value="6+">6+ Months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                placeholder="e.g., San Francisco, CA or Remote"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                disabled={isSubmitting}
              />
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <Label>Required Skills *</Label>
              <div className="flex gap-2">
                <Select
                  value={selectedSkill}
                  onValueChange={setSelectedSkill}
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a skill..." />
                  </SelectTrigger>
                  <SelectContent>
                    {SKILL_OPTIONS.map((skill) => (
                      <SelectItem
                        key={skill}
                        value={skill}
                        disabled={formData.skills.includes(skill)}
                      >
                        {skill}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  onClick={handleAddSkill}
                  disabled={!selectedSkill || isSubmitting}
                  variant="outline"
                >
                  Add
                </Button>
              </div>

              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill) => (
                    <div
                      key={skill}
                      className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        disabled={isSubmitting}
                        className="ml-1 hover:opacity-70"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? "Publishing..." : "Publish Job"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
