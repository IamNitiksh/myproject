"use client"

import { Card } from "@/components/ui/card"
import { Globe, MapPin, Users, Briefcase, Star, MessageCircle, MapIcon, Award, Mail } from "lucide-react"
import Link from "next/link"

export default function CompanyDetailPage({ params }: { params: { id: string } }) {
  // Mock company data - in production, fetch based on params.id
  const company = {
    id: params.id,
    name: "TechCorp Solutions",
    logo: "/tech-logo.jpg",
    banner: "/tech-office-banner.jpg",
    tagline: "Innovative Software Development",
    bio: "Leading software development company specializing in AI, machine learning, and web applications. We build cutting-edge solutions for enterprises worldwide.",
    description:
      "With over 15 years of experience in the tech industry, TechCorp Solutions has successfully delivered 500+ projects across various sectors. Our team of 600+ talented professionals is dedicated to creating innovative solutions that drive business growth.",
    location: "San Francisco, CA",
    website: "techcorp.com",
    email: "careers@techcorp.com",
    industry: "Technology",
    size: "500-1000 employees",
    founded: "2008",
    activeHires: 12,
    totalHires: 145,
    rating: 4.8,
    specialties: ["Web Development", "AI/ML", "Cloud Solutions", "Mobile Apps", "DevOps", "Data Analytics"],
    founderName: "John Smith",
    founderRole: "CEO & Co-founder",
    founderImage: "/founder-photo.jpg",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Company Header */}
        <div className="mb-8">
          {/* Banner */}
          <div className="h-48 max-md:h-32 rounded-lg bg-gradient-to-r from-primary/20 to-primary/5 overflow-hidden mb-6">
            <img
              src={company.banner || "/placeholder.svg"}
              alt={company.name}
              className="w-full h-full object-cover opacity-40"
            />
          </div>

          {/* Company Info */}
          <div className="flex items-start gap-6 max-md:gap-4 mb-6">
            <img
              src={company.logo || "/placeholder.svg"}
              alt={company.name}
              className="w-24 h-24 max-md:w-16 max-md:h-16 rounded-lg border-4 border-card object-cover -mt-12"
            />

            <div className="flex-1 min-w-0">
              <h1 className="text-4xl max-md:text-2xl font-display font-bold mb-2">{company.name}</h1>
              <p className="text-lg text-primary font-semibold mb-4">{company.tagline}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-primary/60 flex-shrink-0" />
                  <span>{company.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-primary/60 flex-shrink-0" />
                  <span>{company.size}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500 flex-shrink-0" />
                  <span>{company.rating} Rating</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="w-4 h-4 text-primary/60 flex-shrink-0" />
                  <span>Founded {company.founded}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 max-md:flex-col">
                <Link
                  href={`/companies/${company.id}/contact`}
                  className="flex items-center justify-center gap-2 px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition font-semibold max-md:w-full"
                >
                  <Mail className="w-4 h-4" />
                  Contact Company
                </Link>
                <button className="flex items-center justify-center gap-2 px-6 py-2 border border-primary rounded-lg hover:bg-primary/10 transition font-semibold max-md:w-full">
                  <MessageCircle className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Section */}
            <Card className="p-6 border border-primary/10">
              <h2 className="text-2xl font-display font-bold mb-4">About Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{company.description}</p>
              <p className="text-muted-foreground leading-relaxed">{company.bio}</p>
            </Card>

            {/* Specialties */}
            <Card className="p-6 border border-primary/10">
              <h2 className="text-2xl font-display font-bold mb-4">Our Specialties</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {company.specialties.map((specialty) => (
                  <div
                    key={specialty}
                    className="flex items-center gap-2 p-3 bg-secondary/30 rounded-lg border border-border"
                  >
                    <Award className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm font-semibold">{specialty}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Founder/Leadership */}
            <Card className="p-6 border border-primary/10">
              <h2 className="text-2xl font-display font-bold mb-6">Leadership</h2>
              <div className="flex items-center gap-4">
                <img
                  src={company.founderImage || "/placeholder.svg"}
                  alt={company.founderName}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-bold text-lg">{company.founderName}</h3>
                  <p className="text-primary font-semibold text-sm mb-2">{company.founderRole}</p>
                  <p className="text-xs text-muted-foreground">
                    Leading the company's vision and strategy for innovation and growth.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="p-6 border border-primary/10">
              <h3 className="font-display font-bold mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Hiring</p>
                  <p className="text-2xl font-bold">{company.activeHires}</p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground mb-1">Total Hires</p>
                  <p className="text-2xl font-bold">{company.totalHires}</p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground mb-1">Success Rate</p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
              </div>
            </Card>

            {/* Contact Info */}
            <Card className="p-6 border border-primary/10">
              <h3 className="font-display font-bold mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapIcon className="w-4 h-4 text-primary/60 mt-1 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="text-muted-foreground">{company.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Globe className="w-4 h-4 text-primary/60 mt-1 flex-shrink-0" />
                  <a href={`https://${company.website}`} className="text-sm text-primary hover:underline">
                    {company.website}
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-primary/60 mt-1 flex-shrink-0" />
                  <a href={`mailto:${company.email}`} className="text-sm text-primary hover:underline">
                    {company.email}
                  </a>
                </div>
              </div>
            </Card>

            {/* Browse Positions */}
            <Link href={`/search/enhanced?company=${company.id}`} className="block">
              <Card className="p-6 border border-primary/10 bg-gradient-to-br from-primary/10 to-primary/5 hover:border-primary/30 transition cursor-pointer h-full flex flex-col items-center justify-center text-center">
                <Briefcase className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-display font-bold">Browse Open Positions</h3>
                <p className="text-xs text-muted-foreground mt-1">View all {company.activeHires} active positions</p>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
