"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import DashboardPageLayout from "@/components/dashboard/layout"
import BracketsIcon from "@/components/icons/brackets"
import { Upload, CheckCircle, Briefcase, Users, Globe } from "lucide-react"

export default function CompanySetupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [logo, setLogo] = useState<string | null>(null)

  // Step 1: Basic Info
  const [companyName, setCompanyName] = useState("")
  const [website, setWebsite] = useState("")
  const [description, setDescription] = useState("")

  // Step 2: Company Details
  const [industry, setIndustry] = useState("")
  const [teamSize, setTeamSize] = useState("")
  const [location, setLocation] = useState("")

  // Step 3: Hiring Info
  const [hiringRoles, setHiringRoles] = useState("")
  const [budget, setBudget] = useState("")
  const [culture, setCulture] = useState("")

  const industries = [
    "Technology",
    "Finance",
    "Healthcare",
    "E-commerce",
    "Education",
    "Manufacturing",
    "Retail",
    "Media & Entertainment",
    "Real Estate",
    "Other"
  ]

  const teamSizeOptions = [
    "1-10",
    "11-50",
    "51-200",
    "201-500",
    "500-1000",
    "1000+"
  ]

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogo(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const validateStep = () => {
    if (step === 1) {
      return companyName.trim().length > 0 && website.trim().length > 0 && description.trim().length > 0
    }
    if (step === 2) {
      return industry.length > 0 && teamSize.length > 0 && location.trim().length > 0
    }
    if (step === 3) {
      return hiringRoles.trim().length > 0 && budget.length > 0
    }
    return false
  }

  const handleNextStep = () => {
    if (validateStep() && step < 3) {
      setStep(step + 1)
    }
  }

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep()) return

    setLoading(true)

    // Create company record
    const companiesRaw = localStorage.getItem("companies")
    const companies = companiesRaw ? JSON.parse(companiesRaw) : []
    const company = {
      id: `company-${Date.now()}`,
      name: companyName,
      website,
      description,
      logo,
      industry,
      teamSize,
      location,
      hiringRoles,
      budget,
      culture,
      createdAt: new Date().toISOString(),
    }
    companies.push(company)
    localStorage.setItem("companies", JSON.stringify(companies))

    // Link company to user
    const userRaw = localStorage.getItem("auth-user")
    if (userRaw) {
      try {
        const user = JSON.parse(userRaw)
        user.companyId = company.id
        localStorage.setItem("auth-user", JSON.stringify(user))
      } catch {}
    }

    setTimeout(() => {
      setLoading(false)
      router.push("/dashboard/employer")
    }, 1000)
  }

  return (
    <DashboardPageLayout
      header={{
        title: "Set Up Your Company",
        description: `Step ${step} of 3 - Complete your company profile`,
        icon: BracketsIcon,
      }}
    >
      <div className="max-w-4xl mx-auto w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex gap-3">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center gap-2 flex-1">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                  step >= num 
                    ? "bg-blue-600 text-white" 
                    : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                }`}>
                  {step > num ? <CheckCircle className="w-5 h-5" /> : num}
                </div>
                {num < 3 && (
                  <div className={`flex-1 h-1 ${
                    step > num 
                      ? "bg-blue-600" 
                      : "bg-slate-200 dark:bg-slate-800"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <Card className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-6">Basic Information</h2>

              {/* Logo Upload */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3">Company Logo</label>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    {logo ? (
                      <img src={logo} alt="Logo" className="w-24 h-24 rounded-lg object-cover border border-slate-200 dark:border-slate-800" />
                    ) : (
                      <div className="w-24 h-24 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center bg-slate-50 dark:bg-slate-900/50">
                        <Upload className="w-6 h-6 text-slate-400" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="cursor-pointer">
                      <div className="px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-center hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <span className="text-sm font-medium">Click to upload logo</span>
                      </div>
                      <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    </label>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </div>

              {/* Company Name */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Company Name *</label>
                <Input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Your company name"
                  required
                />
              </div>

              {/* Website */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Website *</label>
                <Input
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  type="url"
                  placeholder="https://example.com"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold mb-2">Company Description *</label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your company, mission, and what you do"
                  required
                />
              </div>
            </div>
          </Card>
        )}

        {/* Step 2: Company Details */}
        {step === 2 && (
          <Card className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-6">Company Details</h2>

              {/* Industry */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Industry *</label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select industry</option>
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              {/* Team Size */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Team Size *</label>
                <select
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select team size</option>
                  {teamSizeOptions.map((size) => (
                    <option key={size} value={size}>{size} employees</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold mb-2">Headquarters Location *</label>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Country"
                  required
                />
              </div>
            </div>
          </Card>
        )}

        {/* Step 3: Hiring Info */}
        {step === 3 && (
          <Card className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-6">Hiring Information</h2>

              {/* Hiring Roles */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Open Positions/Roles *</label>
                <Input
                  value={hiringRoles}
                  onChange={(e) => setHiringRoles(e.target.value)}
                  placeholder="e.g., Software Engineer, Product Manager, Designer"
                  required
                />
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Separate multiple roles with commas</p>
              </div>

              {/* Hiring Budget */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Annual Hiring Budget *</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select budget range</option>
                  <option value="under-100k">Under $100k</option>
                  <option value="100k-500k">$100k - $500k</option>
                  <option value="500k-1m">$500k - $1M</option>
                  <option value="1m-5m">$1M - $5M</option>
                  <option value="5m-plus">$5M+</option>
                </select>
              </div>

              {/* Company Culture */}
              <div>
                <label className="block text-sm font-semibold mb-2">Company Culture (Optional)</label>
                <Textarea
                  value={culture}
                  onChange={(e) => setCulture(e.target.value)}
                  placeholder="Describe your company culture, values, and what makes your team unique"
                />
              </div>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevStep}
            disabled={step === 1}
            className="flex-1"
          >
            ← Previous
          </Button>
          {step < 3 ? (
            <Button
              type="button"
              onClick={handleNextStep}
              disabled={!validateStep()}
              className="flex-1"
            >
              Next →
            </Button>
          ) : (
            <Button
              type="submit"
              onClick={handleSubmit}
              disabled={!validateStep() || loading}
              className="flex-1"
            >
              {loading ? "Setting up..." : "Complete Setup"}
            </Button>
          )}
        </div>

        {/* Summary Card */}
        {step === 3 && (
          <Card className="p-6 mt-8 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <div className="space-y-3">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Setup Summary
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex gap-2">
                  <Briefcase className="w-4 h-4 text-slate-600 dark:text-slate-400 flex-shrink-0" />
                  <span>{companyName}</span>
                </div>
                <div className="flex gap-2">
                  <Users className="w-4 h-4 text-slate-600 dark:text-slate-400 flex-shrink-0" />
                  <span>{teamSize}</span>
                </div>
                <div className="flex gap-2">
                  <Globe className="w-4 h-4 text-slate-600 dark:text-slate-400 flex-shrink-0" />
                  <span>{location}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-slate-600 dark:text-slate-400">Industry:</span>
                  <span className="font-medium">{industry}</span>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardPageLayout>
  )
}
