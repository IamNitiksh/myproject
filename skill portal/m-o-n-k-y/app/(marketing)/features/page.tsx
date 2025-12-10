import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import Link from "next/link"
import { Sparkles, Users, TrendingUp, Lock, Zap, Code, MessageSquare, BarChart3, Bell, FileText, Settings, Award } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    { icon: Users, title: "Talent Profiles", desc: "Rich profiles with portfolio, skills, experience, and endorsements" },
    { icon: Code, title: "Skill Verification", desc: "Verified skills with community endorsements and rating system" },
    { icon: TrendingUp, title: "Advanced Search", desc: "Filter talent by skills, experience, location, and availability" },
    { icon: Lock, title: "Secure Platform", desc: "Enterprise-grade security with encrypted communications" },
    { icon: MessageSquare, title: "Real-time Chat", desc: "Direct messaging between candidates and employers" },
    { icon: FileText, title: "Offer Management", desc: "Create, send, and track job offers with contracts" },
    { icon: BarChart3, title: "Analytics Dashboard", desc: "Track hiring metrics and team performance" },
    { icon: Bell, title: "Smart Notifications", desc: "Stay updated with activity alerts and opportunities" },
    { icon: Settings, title: "Team Management", desc: "Shared pipelines, roles, and permission controls" },
    { icon: Award, title: "Ratings & Reviews", desc: "Build credibility with community ratings and reviews" },
    { icon: Zap, title: "Quick Hiring", desc: "End-to-end hiring in days, not weeks" },
    { icon: Sparkles, title: "AI-Powered Matching", desc: "Smart recommendations for better job matches" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features for Modern Hiring</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Everything you need to find talent, manage applications, and close offers faster than ever.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <div key={i} className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-lg dark:hover:shadow-blue-900/20 transition-all group">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-4">Ready to explore all features?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Sign up for free and start using Monky today.
            </p>
            <Link href="/auth/signup" className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Get Started Free
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
