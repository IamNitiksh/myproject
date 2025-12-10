"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Send } from "lucide-react"

export default function ContactCompanyPage() {
  const router = useRouter()
  const [selectedCompany, setSelectedCompany] = useState("")
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    name: "",
    email: "",
  })
  const [loading, setLoading] = useState(false)

  const companies = [
    { id: "1", name: "TechCorp Solutions" },
    { id: "2", name: "DesignStudio Pro" },
    { id: "3", name: "DataFlow Analytics" },
    { id: "4", name: "CloudSync Innovations" },
    { id: "5", name: "MobileFirst Apps" },
    { id: "6", name: "SecurityShield Tech" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate sending email
    setTimeout(() => {
      setLoading(false)
      alert("Message sent successfully!")
      router.push("/dashboard/jobseeker")
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl max-md:text-2xl font-display font-bold mb-2">Contact a Company</h1>
          <p className="text-muted-foreground">Send a message or email to hiring managers at top companies</p>
        </div>

        <Card className="p-8 border border-primary/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Your Info */}
            <div>
              <h2 className="text-lg font-display font-bold mb-4">Your Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold block mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Company Selection */}
            <div className="border-t border-border pt-6">
              <h2 className="text-lg font-display font-bold mb-4">Select Company</h2>
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                required
              >
                <option value="">Choose a company...</option>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="border-t border-border pt-6">
              <h2 className="text-lg font-display font-bold mb-4">Your Message</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold block mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g., Frontend Developer Position Inquiry"
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell them about your interest, skills, and why you'd be a great fit..."
                    rows={6}
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 resize-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="border-t border-border pt-6 flex gap-3 max-md:flex-col">
              <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center justify-center gap-2"
              >
                {loading ? "Sending..." : "Send Message"} {!loading && <Send className="w-4 h-4" />}
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Box */}
        <Card className="mt-6 p-6 border border-primary/10 bg-primary/5">
          <div className="flex gap-3">
            <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Direct Communication</h3>
              <p className="text-sm text-muted-foreground">
                Your message will be sent directly to the company's hiring team. Be professional and highlight your
                relevant skills and experience.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
