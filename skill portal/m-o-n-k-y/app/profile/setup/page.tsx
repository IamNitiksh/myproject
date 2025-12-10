"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Trash2, Upload, CheckCircle, MapPin } from "lucide-react"

interface Skill {
  id: string
  name: string
  proficiency: "beginner" | "intermediate" | "advanced" | "expert"
  endorsements: number
  years: number
}

interface Education {
  id: string
  school: string
  degree: string
  field: string
  year: string
}

interface Experience {
  id: string
  company: string
  role: string
  duration: string
  description: string
}

export default function ProfileSetupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [profileData, setProfileData] = useState({
    title: "",
    bio: "",
    location: "",
    avatar: "",
    hourlyRate: "",
    availability: "available",
  })

  const [skills, setSkills] = useState<Skill[]>([])
  const [newSkill, setNewSkill] = useState({ name: "", proficiency: "intermediate" as const, years: 1 })

  const [education, setEducation] = useState<Education[]>([])
  const [newEducation, setNewEducation] = useState({ school: "", degree: "", field: "", year: "" })

  const [experience, setExperience] = useState<Experience[]>([])
  const [newExperience, setNewExperience] = useState({ company: "", role: "", duration: "", description: "" })

  const handleAddSkill = () => {
    if (newSkill.name.trim()) {
      setSkills([...skills, { id: Date.now().toString(), ...newSkill, endorsements: 0 }])
      setNewSkill({ name: "", proficiency: "intermediate", years: 1 })
    }
  }

  const handleRemoveSkill = (id: string) => {
    setSkills(skills.filter((s) => s.id !== id))
  }

  const handleAddEducation = () => {
    if (newEducation.school.trim()) {
      setEducation([...education, { id: Date.now().toString(), ...newEducation }])
      setNewEducation({ school: "", degree: "", field: "", year: "" })
    }
  }

  const handleRemoveEducation = (id: string) => {
    setEducation(education.filter((e) => e.id !== id))
  }

  const handleAddExperience = () => {
    if (newExperience.company.trim()) {
      setExperience([...experience, { id: Date.now().toString(), ...newExperience }])
      setNewExperience({ company: "", role: "", duration: "", description: "" })
    }
  }

  const handleRemoveExperience = (id: string) => {
    setExperience(experience.filter((e) => e.id !== id))
  }

  const handleSaveProfile = () => {
    const userProfile = {
      ...profileData,
      skills,
      education,
      experience,
      completedAt: new Date(),
    }
    localStorage.setItem("userProfile", JSON.stringify(userProfile))
    router.push("/dashboard/jobseeker")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-2">Complete Your Profile</h1>
          <p className="text-muted-foreground">Let employers know who you are and what you can do</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-12 max-md:mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex flex-col items-center flex-1">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm mb-2 transition ${
                  s === step
                    ? "bg-primary text-primary-foreground"
                    : s < step
                      ? "bg-success text-foreground"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {s < step ? "✓" : s}
              </div>
              <span className="text-xs font-semibold text-muted-foreground max-md:hidden">
                {s === 1 ? "Basic Info" : s === 2 ? "Skills" : s === 3 ? "Experience" : "Education"}
              </span>
            </div>
          ))}
        </div>

        {/* Step 1: Basic Profile Info */}
        {step === 1 && (
          <Card className="p-8 border border-primary/10 mb-8">
            <h2 className="text-2xl font-display font-bold mb-6">Basic Information</h2>

            <div className="space-y-6">
              {/* Avatar Upload */}
              <div>
                <label className="text-sm font-semibold block mb-3">Profile Picture</label>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 rounded-lg bg-secondary/50 border-2 border-dashed border-border flex items-center justify-center">
                    {profileData.avatar ? (
                      <img
                        src={profileData.avatar || "/placeholder.svg"}
                        alt="avatar"
                        className="w-full h-full rounded-lg object-cover"
                      />
                    ) : (
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  <button
                    type="button"
                    className="px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg text-sm font-semibold transition"
                  >
                    Upload Photo
                  </button>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="text-sm font-semibold block mb-2">Professional Title</label>
                <input
                  type="text"
                  value={profileData.title}
                  onChange={(e) => setProfileData({ ...profileData, title: e.target.value })}
                  placeholder="e.g., Senior React Developer"
                  className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="text-sm font-semibold block mb-2">Bio</label>
                <textarea
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  placeholder="Tell us about yourself and what you're looking for..."
                  rows={4}
                  className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 resize-none"
                />
              </div>

              {/* Location */}
              <div>
                <label className="text-sm font-semibold block mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-primary/60" />
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    placeholder="City, Country"
                    className="w-full bg-secondary/50 border border-border rounded-lg pl-10 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  />
                </div>
              </div>

              {/* Hourly Rate & Availability */}
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                <div>
                  <label className="text-sm font-semibold block mb-2">Hourly Rate (USD)</label>
                  <input
                    type="number"
                    value={profileData.hourlyRate}
                    onChange={(e) => setProfileData({ ...profileData, hourlyRate: e.target.value })}
                    placeholder="e.g., 50"
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold block mb-2">Availability</label>
                  <select
                    value={profileData.availability}
                    onChange={(e) => setProfileData({ ...profileData, availability: e.target.value })}
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  >
                    <option value="available">Available</option>
                    <option value="not-available">Not Available</option>
                    <option value="part-time">Part Time</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <Button variant="outline" className="px-6 bg-transparent">
                Back
              </Button>
              <Button onClick={() => setStep(2)} className="bg-primary hover:bg-primary/90 px-6">
                Next
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Skills */}
        {step === 2 && (
          <Card className="p-8 border border-primary/10 mb-8">
            <h2 className="text-2xl font-display font-bold mb-6">Skills & Expertise</h2>

            {/* Add Skill Form */}
            <div className="mb-8 p-6 bg-secondary/30 border border-border rounded-lg">
              <h3 className="font-semibold mb-4">Add a Skill</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold block mb-2">Skill Name</label>
                  <input
                    type="text"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                    placeholder="e.g., React, TypeScript, UI Design"
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Proficiency</label>
                    <select
                      value={newSkill.proficiency}
                      onChange={(e) => setNewSkill({ ...newSkill, proficiency: e.target.value as any })}
                      className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold block mb-2">Years of Experience</label>
                    <input
                      type="number"
                      value={newSkill.years}
                      onChange={(e) => setNewSkill({ ...newSkill, years: Number.parseInt(e.target.value) || 0 })}
                      min="0"
                      max="50"
                      className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition self-end max-md:mt-2"
                  >
                    <Plus className="w-4 h-4" /> Add Skill
                  </button>
                </div>
              </div>
            </div>

            {/* Skills List */}
            <div>
              <h3 className="font-semibold mb-4">Your Skills ({skills.length})</h3>
              <div className="space-y-3">
                {skills.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No skills added yet. Add your first skill above!
                  </p>
                ) : (
                  skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg border border-border"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{skill.name}</h4>
                          <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">
                            {skill.proficiency.charAt(0).toUpperCase() + skill.proficiency.slice(1)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {skill.years} year{skill.years !== 1 ? "s" : ""} • {skill.endorsements} endorsements
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemoveSkill(skill.id)}
                        className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={() => setStep(1)} className="px-6">
                Back
              </Button>
              <Button onClick={() => setStep(3)} className="bg-primary hover:bg-primary/90 px-6">
                Next
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Experience */}
        {step === 3 && (
          <Card className="p-8 border border-primary/10 mb-8">
            <h2 className="text-2xl font-display font-bold mb-6">Work Experience</h2>

            {/* Add Experience Form */}
            <div className="mb-8 p-6 bg-secondary/30 border border-border rounded-lg">
              <h3 className="font-semibold mb-4">Add Work Experience</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                  <input
                    type="text"
                    value={newExperience.company}
                    onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                    placeholder="Company Name"
                    className="bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  />
                  <input
                    type="text"
                    value={newExperience.role}
                    onChange={(e) => setNewExperience({ ...newExperience, role: e.target.value })}
                    placeholder="Job Title"
                    className="bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  />
                </div>

                <input
                  type="text"
                  value={newExperience.duration}
                  onChange={(e) => setNewExperience({ ...newExperience, duration: e.target.value })}
                  placeholder="e.g., Jan 2020 - Dec 2022"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                />

                <textarea
                  value={newExperience.description}
                  onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                  placeholder="Describe your responsibilities and achievements..."
                  rows={3}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 resize-none"
                />

                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold py-3 transition"
                >
                  <Plus className="w-4 h-4" /> Add Experience
                </button>
              </div>
            </div>

            {/* Experience List */}
            <div>
              <h3 className="font-semibold mb-4">Your Experience ({experience.length})</h3>
              <div className="space-y-3">
                {experience.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No experience added yet.</p>
                ) : (
                  experience.map((exp) => (
                    <div key={exp.id} className="p-4 bg-secondary/30 rounded-lg border border-border">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{exp.role}</h4>
                          <p className="text-sm text-muted-foreground">{exp.company}</p>
                          <p className="text-xs text-muted-foreground mt-1">{exp.duration}</p>
                        </div>
                        <button
                          onClick={() => handleRemoveExperience(exp.id)}
                          className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{exp.description}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={() => setStep(2)} className="px-6">
                Back
              </Button>
              <Button onClick={() => setStep(4)} className="bg-primary hover:bg-primary/90 px-6">
                Next
              </Button>
            </div>
          </Card>
        )}

        {/* Step 4: Education */}
        {step === 4 && (
          <Card className="p-8 border border-primary/10 mb-8">
            <h2 className="text-2xl font-display font-bold mb-6">Education</h2>

            {/* Add Education Form */}
            <div className="mb-8 p-6 bg-secondary/30 border border-border rounded-lg">
              <h3 className="font-semibold mb-4">Add Education</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  value={newEducation.school}
                  onChange={(e) => setNewEducation({ ...newEducation, school: e.target.value })}
                  placeholder="School/University Name"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                />

                <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                  <input
                    type="text"
                    value={newEducation.degree}
                    onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                    placeholder="Degree"
                    className="bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  />
                  <input
                    type="text"
                    value={newEducation.field}
                    onChange={(e) => setNewEducation({ ...newEducation, field: e.target.value })}
                    placeholder="Field of Study"
                    className="bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  />
                </div>

                <input
                  type="text"
                  value={newEducation.year}
                  onChange={(e) => setNewEducation({ ...newEducation, year: e.target.value })}
                  placeholder="Graduation Year"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                />

                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold py-3 transition"
                >
                  <Plus className="w-4 h-4" /> Add Education
                </button>
              </div>
            </div>

            {/* Education List */}
            <div>
              <h3 className="font-semibold mb-4">Your Education ({education.length})</h3>
              <div className="space-y-3">
                {education.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No education added yet.</p>
                ) : (
                  education.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg border border-border"
                    >
                      <div>
                        <h4 className="font-semibold">
                          {edu.degree} in {edu.field}
                        </h4>
                        <p className="text-sm text-muted-foreground">{edu.school}</p>
                        <p className="text-xs text-muted-foreground mt-1">{edu.year}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveEducation(edu.id)}
                        className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex justify-between mt-8 max-md:flex-col max-md:gap-3">
              <Button variant="outline" onClick={() => setStep(3)} className="px-6">
                Back
              </Button>
              <Button
                onClick={handleSaveProfile}
                className="bg-success hover:bg-success/90 text-foreground px-6 flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" /> Complete Profile
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
