import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import AuthRedirect from "@/components/landing/auth-redirect"
import Link from "next/link"
import { Sparkles, Zap, Users, Trophy, TrendingUp, Shield, Search, Briefcase, CheckCircle, Code, Rocket, Heart } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <AuthRedirect />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-20 pb-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 dark:opacity-5">
            <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl" />
            <div className="absolute top-40 right-10 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animation-delay-2000" />
            <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animation-delay-4000" />
          </div>
          
          <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Welcome to Monky OS</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tighter mb-6">
              Where <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 text-transparent bg-clip-text">Talent Meets Opportunity</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Connect with the world's best talent. Build teams that ship. Whether you're hiring or growing your career, Monky makes it seamless and fast.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/signup" className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                Get Started Free
              </Link>
              <Link href="/features" className="px-8 py-4 rounded-lg border-2 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                Learn More
              </Link>
            </div>

            <div className="mt-12 text-sm text-slate-600 dark:text-slate-400">
              ✨ No credit card required • ✨ Setup in 2 minutes • ✨ Join 10,000+ users
            </div>
          </div>
        </section>

        {/* Dual Value Props */}
        <section className="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {/* For Talent */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-3xl font-bold">For Talent</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  Showcase your skills to companies actively hiring. Get discovered, get offers, and land your dream role.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Build a powerful portfolio that stands out</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Get discovered by verified companies</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Negotiate and accept the best offers</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Manage contracts and stay organized</span>
                  </li>
                </ul>
              </div>

              {/* For Companies */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h2 className="text-3xl font-bold">For Companies</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  Find qualified talent, manage your hiring pipeline, and close offers faster than ever before.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Advanced search and skill-based filtering</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Streamlined candidate management pipeline</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Send and manage offers directly in-app</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">Team collaboration and shared pipelines</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
              <p className="text-xl text-slate-600 dark:text-slate-400">Everything you need to succeed</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Search, title: "Smart Search", desc: "Find talent by skills, experience, location, and availability in seconds." },
                { icon: Briefcase, title: "Offer Management", desc: "Create, send, and track job offers with built-in contract management." },
                { icon: TrendingUp, title: "Analytics", desc: "Track hiring metrics, pipeline status, and team performance." },
                { icon: Shield, title: "Verified Profiles", desc: "Trust verified professionals with reviewed portfolios and ratings." },
                { icon: Code, title: "Skill Endorsements", desc: "Endorse and validate technical and professional skills." },
                { icon: Zap, title: "Real-time Messaging", desc: "Communicate instantly with candidates and hiring teams." },
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-lg dark:hover:shadow-blue-900/20 transition-all group">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-900 dark:to-purple-900">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-white">
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
                <p className="text-lg opacity-90">Active Professionals</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">2.5K+</div>
                <p className="text-lg opacity-90">Companies Hiring</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">50K+</div>
                <p className="text-lg opacity-90">Jobs Posted</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <Rocket className="w-16 h-16 mx-auto mb-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
              Join thousands of professionals and companies building better teams on Monky.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup" className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                Sign Up for Free
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-lg border-2 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
