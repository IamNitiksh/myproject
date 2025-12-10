"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Globe, MapPin, Users, Briefcase, Star, MessageCircle, Search, Filter } from "lucide-react"
import Link from "next/link"

interface Company {
  id: string
  name: string
  logo: string
  tagline: string
  bio: string
  location: string
  website: string
  industry: string
  size: string
  activeHires: number
  totalHires: number
  rating: number
  image: string
}

const companies: Company[] = [
  {
    id: "1",
    name: "TechCorp Solutions",
    logo: "/tech-logo.jpg",
    tagline: "Innovative Software Development",
    bio: "Leading software development company specializing in AI, machine learning, and web applications. We build cutting-edge solutions for enterprises worldwide.",
    location: "San Francisco, CA",
    website: "techcorp.com",
    industry: "Technology",
    size: "500-1000 employees",
    activeHires: 12,
    totalHires: 145,
    rating: 4.8,
    image: "/tech-office.jpg",
  },
  {
    id: "2",
    name: "DesignStudio Pro",
    logo: "/design-logo.jpg",
    tagline: "Creative Design Agency",
    bio: "Award-winning design agency focused on creating beautiful, user-centric digital experiences. Specializing in UI/UX, branding, and motion design.",
    location: "New York, NY",
    website: "designstudio.com",
    industry: "Design",
    size: "50-200 employees",
    activeHires: 8,
    totalHires: 89,
    rating: 4.9,
    image: "/design-office.jpg",
  },
  {
    id: "3",
    name: "DataFlow Analytics",
    logo: "/data-logo.jpg",
    tagline: "Business Intelligence & Analytics",
    bio: "Enterprise data analytics platform helping businesses make data-driven decisions. Specialized in big data, visualization, and predictive analytics.",
    location: "Boston, MA",
    website: "dataflow.com",
    industry: "Analytics",
    size: "200-500 employees",
    activeHires: 15,
    totalHires: 234,
    rating: 4.7,
    image: "/data-analytics.jpg",
  },
  {
    id: "4",
    name: "CloudSync Innovations",
    logo: "/cloud-logo.jpg",
    tagline: "Cloud Infrastructure Platform",
    bio: "Next-generation cloud infrastructure and DevOps solutions. We help startups and enterprises scale their applications with ease.",
    location: "Seattle, WA",
    website: "cloudsync.com",
    industry: "Cloud Computing",
    size: "100-500 employees",
    activeHires: 10,
    totalHires: 156,
    rating: 4.6,
    image: "/cloud-tech.jpg",
  },
  {
    id: "5",
    name: "MobileFirst Apps",
    logo: "/mobile-logo.jpg",
    tagline: "Mobile Application Development",
    bio: "Specializing in iOS and Android development. Our team creates engaging, high-performance mobile applications for global brands.",
    location: "Austin, TX",
    website: "mobilefirst.com",
    industry: "Mobile Development",
    size: "50-150 employees",
    activeHires: 6,
    totalHires: 73,
    rating: 4.8,
    image: "/mobile-dev.jpg",
  },
  {
    id: "6",
    name: "SecurityShield Tech",
    logo: "/security-logo.jpg",
    tagline: "Cybersecurity Solutions",
    bio: "Enterprise cybersecurity and compliance solutions. Protecting businesses from threats since 2010 with industry-leading expertise.",
    location: "Portland, OR",
    website: "securityshield.com",
    industry: "Cybersecurity",
    size: "150-300 employees",
    activeHires: 9,
    totalHires: 112,
    rating: 4.9,
    image: "/digital-security-abstract.png",
  },
]

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState("all")

  const industries = ["all", ...new Set(companies.map((c) => c.industry))]

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.bio.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesIndustry = selectedIndustry === "all" || company.industry === selectedIndustry
    return matchesSearch && matchesIndustry
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl max-md:text-2xl font-display font-bold mb-2">Explore Companies</h1>
          <p className="text-muted-foreground">Discover leading companies hiring top talent</p>
        </div>

        {/* Search and Filter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-4 top-3 w-5 h-5 text-primary/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search companies by name..."
                className="w-full bg-card border border-primary/10 rounded-lg pl-12 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="flex-1 bg-card border border-primary/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
            >
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry === "all" ? "All Industries" : industry}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Companies Grid */}
        <div className="space-y-4 max-md:space-y-3">
          {filteredCompanies.length === 0 ? (
            <Card className="p-12 text-center border border-primary/10">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="font-semibold mb-2">No companies found</h3>
              <p className="text-muted-foreground text-sm">Try adjusting your search or filters</p>
            </Card>
          ) : (
            filteredCompanies.map((company) => (
              <Card
                key={company.id}
                className="border border-primary/10 hover:border-primary/30 transition overflow-hidden"
              >
                {/* Company Banner */}
                <div className="h-32 max-md:h-24 bg-gradient-to-r from-primary/20 to-primary/5 relative">
                  <img
                    src={company.image || "/placeholder.svg"}
                    alt={company.name}
                    className="w-full h-full object-cover opacity-30"
                  />
                </div>

                {/* Company Content */}
                <div className="p-6 max-md:p-4">
                  <div className="flex items-start gap-4 max-md:gap-3 mb-4">
                    <div className="flex-shrink-0">
                      <img
                        src={company.logo || "/placeholder.svg"}
                        alt={company.name}
                        className="w-16 h-16 max-md:w-12 max-md:h-12 rounded-lg border border-primary/10 object-cover -mt-12 bg-card"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h2 className="text-2xl max-md:text-lg font-bold mb-1">{company.name}</h2>
                      <p className="text-sm text-primary font-semibold mb-2">{company.tagline}</p>

                      <div className="flex flex-wrap gap-3 max-md:gap-2 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {company.location}
                        </div>
                        <div>•</div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {company.size}
                        </div>
                        <div>•</div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          {company.rating}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 max-md:flex-col max-md:w-full">
                      <Link
                        href={`/companies/${company.id}`}
                        className="px-4 py-2 border border-primary rounded-lg hover:bg-primary/10 transition font-semibold text-sm whitespace-nowrap max-md:text-center"
                      >
                        View Profile
                      </Link>
                      <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition font-semibold text-sm whitespace-nowrap max-md:w-full">
                        <MessageCircle className="w-4 h-4" />
                        <span className="max-md:hidden">Contact</span>
                      </button>
                    </div>
                  </div>

                  {/* Company Bio */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{company.bio}</p>

                  {/* Stats & Info */}
                  <div className="flex flex-wrap items-center gap-4 max-md:gap-3 text-sm border-t border-border pt-4">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary/60" />
                      <span>
                        <span className="font-semibold text-foreground">{company.activeHires}</span> active hires
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary/60" />
                      <span>
                        <span className="font-semibold text-foreground">{company.totalHires}</span> total hires
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-primary/60" />
                      <a href={`https://${company.website}`} className="text-primary hover:underline">
                        {company.website}
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
