"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import DashboardPageLayout from "@/components/dashboard/layout"
import BracketsIcon from "@/components/icons/brackets"
import { Briefcase, DollarSign, MapPin, Users, Calendar, CheckCircle } from "lucide-react"

export default function PostJobPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  // Form state
  const [jobTitle, setJobTitle] = useState("")
  const [jobDescription, setJobDescription] = useState("")
  const [salary, setSalary] = useState("")
  const [salaryMax, setSalaryMax] = useState("")
  const [location, setLocation] = useState("")
  const [jobType, setJobType] = useState("full-time")
  const [experience, setExperience] = useState("")
  const [requirements, setRequirements] = useState("")
  const [benefits, setBenefits] = useState("")
  const [deadline, setDeadline] = useState("")

  const jobTypes = ["full-time", "part-time", "contract", "remote", "hybrid"]
  const experienceLevels = ["Entry Level", "Mid-Level", "Senior", "Lead/Manager", "Executive"]

  const validateForm = () => {
    return (
      jobTitle.trim().length > 0 &&
      jobDescription.trim().length > 0 &&
      salary.trim().length > 0 &&
      location.trim().length > 0 &&
      experience.length > 0
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)

    // Save job to localStorage
    const jobsRaw = localStorage.getItem("job-postings")
    const jobs = jobsRaw ? JSON.parse(jobsRaw) : []
    
    const newJob = {
      id: `job-${Date.now()}`,
      title: jobTitle,
      description: jobDescription,
      salary: salary,
      salaryMax: salaryMax || salary,
      location: location,
      jobType: jobType,
      experience: experience,
      requirements: requirements,
      benefits: benefits,
      deadline: deadline,
      postedDate: new Date().toISOString(),
      status: "active",
    }
    
    jobs.push(newJob)
    localStorage.setItem("job-postings", JSON.stringify(jobs))

    setTimeout(() => {
      setLoading(false)
      setSuccessMessage(`Job "${jobTitle}" posted successfully!`)
      
      setTimeout(() => {
        router.push("/dashboard/employer")
      }, 2000)
    }, 1000)
  }

  return (
    <DashboardPageLayout
      header={{
        title: "Post a Job",
        description: "Create a new job opportunity for your company",
        icon: BracketsIcon,
      }}
    >
      <div className="max-w-4xl mx-auto w-full">
        {successMessage && (
          <Card className="p-4 mb-6 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-green-800 dark:text-green-200 font-medium">{successMessage}</p>
          </Card>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Job Title & Type */}
          <Card className="p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Job Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">Job Title *</label>
                <Input
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g., Senior Frontend Engineer"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Job Type *</label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1).replace("-", " ")}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Experience Level *</label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select experience level</option>
                  {experienceLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>

          {/* Location & Salary */}
          <Card className="p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Compensation & Location
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">Location *</label>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., San Francisco, CA or Remote"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Minimum Salary (USD) *</label>
                <Input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="e.g., 120000"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Maximum Salary (USD)</label>
                <Input
                  type="number"
                  value={salaryMax}
                  onChange={(e) => setSalaryMax(e.target.value)}
                  placeholder="e.g., 180000"
                />
              </div>
            </div>
          </Card>

          {/* Job Description */}
          <Card className="p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Job Description
            </h2>
            <div>
              <label className="block text-sm font-semibold mb-2">Description *</label>
              <Textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Describe the role, responsibilities, and what you're looking for in a candidate..."
                className="h-40"
                required
              />
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Include role responsibilities, day-to-day tasks, and team structure</p>
            </div>
          </Card>

          {/* Requirements */}
          <Card className="p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Requirements
            </h2>
            <div>
              <label className="block text-sm font-semibold mb-2">Required Skills & Experience</label>
              <Textarea
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="e.g., 5+ years React experience, proficiency in TypeScript, experience with Next.js"
                className="h-32"
              />
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">List key requirements (separate by line breaks)</p>
            </div>
          </Card>

          {/* Benefits */}
          <Card className="p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Benefits & Perks
            </h2>
            <div>
              <label className="block text-sm font-semibold mb-2">Benefits (Optional)</label>
              <Textarea
                value={benefits}
                onChange={(e) => setBenefits(e.target.value)}
                placeholder="e.g., Competitive health insurance, 401k match, remote work, professional development budget"
                className="h-24"
              />
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Highlight what makes this role attractive</p>
            </div>
          </Card>

          {/* Application Deadline */}
          <Card className="p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Application Deadline
            </h2>
            <div>
              <label className="block text-sm font-semibold mb-2">Deadline (Optional)</label>
              <Input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!validateForm() || loading}
              className="flex-1"
            >
              {loading ? "Publishing..." : "Publish Job"}
            </Button>
          </div>

          {/* Tips */}
          <Card className="p-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold mb-3 text-blue-900 dark:text-blue-100">💡 Tips for a Great Job Post</h3>
            <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
              <li>✓ Be specific about responsibilities and requirements</li>
              <li>✓ Mention salary range to attract qualified candidates</li>
              <li>✓ Highlight company culture and team benefits</li>
              <li>✓ Include clear next steps in your application process</li>
              <li>✓ Proofread for errors and clarity</li>
            </ul>
          </Card>
        </form>
      </div>
    </DashboardPageLayout>
  )
}
