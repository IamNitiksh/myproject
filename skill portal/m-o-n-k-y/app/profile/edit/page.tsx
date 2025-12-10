"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { redirect } from "next/navigation"
import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import BracketsIcon from "@/components/icons/brackets"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { X, Plus } from "lucide-react"
import type { User, Skill } from "@/types/job-portal"

export default function EditProfilePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, token } = useAuth()

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    bio: "",
    location: "",
    hourlyRate: "",
    isAvailable: false,
  })
  const [skills, setSkills] = useState<string[]>([])
  const [newSkill, setNewSkill] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [resume, setResume] = useState<{ name: string; url?: string } | null>(null)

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
          const userProfile = data.user
          setFormData({
            name: userProfile.name,
            title: userProfile.profile?.title || "",
            bio: userProfile.profile?.bio || "",
            location: userProfile.profile?.location || "",
            hourlyRate: userProfile.profile?.hourlyRate?.toString() || "",
            isAvailable: userProfile.profile?.isAvailable || false,
          })
          setSkills(userProfile.skills || [])
          setResume(userProfile.profile?.resume || null)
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

  const handleSave = async () => {
    setIsSaving(true)
    setError(null)
    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...formData, skills }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Failed to save profile")
      }

      router.push("/profile")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setIsSaving(false)
    }
  }

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
    if (!allowed.includes(file.type)) {
      alert("Please upload a PDF or DOC/DOCX file")
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("File too large. Maximum size is 5MB")
      return
    }

    const fd = new FormData()
    fd.append("file", file)

    ;(async () => {
      try {
        const res = await fetch("/api/uploads", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: fd,
        })

        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          alert(err.error || "Upload failed")
          return
        }

        const data = await res.json()
        const r = { name: data.name || file.name, url: data.url }
        setResume(r)
      } catch (err) {
        console.error(err)
        alert("Upload failed")
      }
    })()
  }

  const handleRemoveResume = () => {
    setResume(null)
  }

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove))
  }

  const defaultTab = searchParams.get("tab") || "basic"
  
  if (loading) {
    return <DashboardPageLayout header={{ title: "Edit Profile" }}><p>Loading...</p></DashboardPageLayout>
  }

  if (error) {
    return <DashboardPageLayout header={{ title: "Edit Profile" }}><p className="text-red-500">{error}</p></DashboardPageLayout>
  }

  return (
    <DashboardPageLayout
      header={{
        title: "Edit Profile",
        description: "Update your professional information",
        icon: BracketsIcon,
      }}
    >
      <Card className="p-8">
        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
          </TabsList>

          {/* Basic Info Tab */}
          <TabsContent value="basic" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Professional Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Full Stack Developer"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="City, Country"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hourly">Hourly Rate ($)</Label>
                <Input
                  id="hourly"
                  type="number"
                  value={formData.hourlyRate}
                  onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                  placeholder="75"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Tell us about yourself..."
                rows={4}
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="availability"
                checked={formData.isAvailable}
                onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                className="w-4 h-4 rounded border-border cursor-pointer"
              />
              <Label htmlFor="availability" className="cursor-pointer">
                I am currently available for work
              </Label>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resume">Resume / CV (PDF, DOC, DOCX)</Label>
              <div className="flex items-center gap-3">
                <input
                  id="resume"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleResumeChange}
                  className=""
                />
                {resume ? (
                  <div className="flex items-center gap-3">
                    <a href={resume.url} target="_blank" rel="noreferrer" className="underline">
                      {resume.name}
                    </a>
                    <Button variant="ghost" size="sm" onClick={handleRemoveResume}>
                      Remove
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No resume uploaded</p>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Add New Skill</h3>
              <div className="flex gap-3">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g., React, Python, Design Systems"
                />
                <Button onClick={addSkill} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Your Skills</h3>
              {skills.length === 0 ? (
                <p className="text-muted-foreground">No skills added yet</p>
              ) : (
                <div className="space-y-3">
                  {skills.map((skill) => (
                    <div key={skill} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                      <div>
                        <h4 className="font-semibold">{skill}</h4>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSkill(skill)}
                        className="text-destructive hover:text-destructive"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex gap-3 mt-8">
          <Button onClick={handleSave} disabled={isSaving} className="flex-1">
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
          <Button variant="outline" onClick={() => router.back()} className="flex-1">
            Cancel
          </Button>
        </div>
      </Card>
    </DashboardPageLayout>
  )
}
