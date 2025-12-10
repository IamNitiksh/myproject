import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import { CheckCircle, Circle, Lock } from "lucide-react"

export default function RoadmapPage() {
  const timeline = [
    {
      quarter: "Q1 2025",
      status: "done",
      items: [
        "Core platform launch with user profiles",
        "Job posting and search functionality",
        "Basic messaging system",
        "JWT authentication system",
      ]
    },
    {
      quarter: "Q2 2025",
      status: "in-progress",
      items: [
        "Company setup and dashboard",
        "Advanced skill endorsements",
        "Analytics and metrics",
        "Mobile app (beta)",
      ]
    },
    {
      quarter: "Q3 2025",
      status: "upcoming",
      items: [
        "AI-powered job matching",
        "Enterprise SSO/SAML",
        "Video interview integration",
        "Background check integrations",
      ]
    },
    {
      quarter: "Q4 2025",
      status: "upcoming",
      items: [
        "Global expansion (EU, APAC)",
        "Compliance certifications (SOC 2, ISO)",
        "Advanced reporting and exports",
        "API marketplace",
      ]
    },
  ]

  const getIcon = (status: string) => {
    if (status === "done") return <CheckCircle className="w-6 h-6 text-green-500" />
    if (status === "in-progress") return <Circle className="w-6 h-6 text-blue-500" />
    return <Lock className="w-6 h-6 text-slate-400" />
  }

  const getStatusColor = (status: string) => {
    if (status === "done") return "bg-green-100 dark:bg-green-900/20 border-green-200 dark:border-green-800"
    if (status === "in-progress") return "bg-blue-100 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
    return "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-60"
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Roadmap</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              See what we're building and what's coming next. Updated quarterly.
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="space-y-8">
              {timeline.map((period, i) => (
                <div key={i} className={`p-8 rounded-xl border-2 ${getStatusColor(period.status)} transition-all`}>
                  <div className="flex items-center gap-3 mb-4">
                    {getIcon(period.status)}
                    <h2 className="text-2xl font-bold">{period.quarter}</h2>
                    <span className="ml-auto text-sm font-semibold capitalize">
                      {period.status === "done" && <span className="text-green-600">Completed</span>}
                      {period.status === "in-progress" && <span className="text-blue-600">In Progress</span>}
                      {period.status === "upcoming" && <span className="text-slate-600">Upcoming</span>}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {period.items.map((item, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="text-blue-600 dark:text-blue-400 font-bold">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
