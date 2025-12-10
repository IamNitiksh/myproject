import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import Link from "next/link"
import { Shield, Users, BarChart3, Lock, Zap, HeadsetIcon, CheckCircle } from "lucide-react"

export default function EnterprisePage() {
  const features = [
    { icon: Shield, title: "Security & Compliance", desc: "SOC 2 certified, GDPR compliant, and enterprise-grade encryption" },
    { icon: Users, title: "SSO & SAML", desc: "Seamless integration with your existing identity infrastructure" },
    { icon: BarChart3, title: "Advanced Analytics", desc: "Deep insights into hiring metrics, funnel analysis, and team performance" },
    { icon: Lock, title: "Role-Based Access", desc: "Granular permission controls for teams and departments" },
    { icon: Zap, title: "API Access", desc: "Full API for custom integrations and automation" },
    { icon: HeadsetIcon, title: "Dedicated Support", desc: "Priority support with dedicated account manager" },
  ]

  const useCases = [
    "Multi-team hiring coordination across departments",
    "Compliance and audit trail requirements",
    "Custom workflows and integrations",
    "High-volume candidate screening",
    "Global talent acquisition",
    "Enterprise onboarding",
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Enterprise-Grade Hiring</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Built for large-scale talent acquisition with security, compliance, and enterprise features.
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

        {/* Use Cases */}
        <section className="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Perfect For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {useCases.map((useCase, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-lg">{useCase}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Highlight */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="text-2xl font-bold mb-2">Unlimited Users</h3>
                <p className="text-slate-600 dark:text-slate-400">Add as many team members as you need</p>
              </div>
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="text-2xl font-bold mb-2">Custom SLA</h3>
                <p className="text-slate-600 dark:text-slate-400">Guaranteed uptime with priority support</p>
              </div>
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="text-2xl font-bold mb-2">Flexible Pricing</h3>
                <p className="text-slate-600 dark:text-slate-400">Pay based on usage or custom volume deals</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-4">Ready to scale your hiring?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Contact our sales team to discuss your enterprise needs.
            </p>
            <Link href="/contact" className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Contact Sales
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
