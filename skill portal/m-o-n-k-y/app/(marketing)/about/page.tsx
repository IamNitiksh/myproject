import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import Link from "next/link"
import { Heart, Globe, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Monky</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We're building the future of hiring. Connecting talented professionals with opportunities they love.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Monky started with a simple observation: hiring is broken. Companies struggle to find qualified talent, and talented individuals struggle to get discovered. We saw an opportunity to fix this.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                In 2024, our team set out to build a platform that puts people first. We wanted to create a space where trust matters, where skills are recognized, and where opportunity meets talent.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Make hiring fairer, faster, and more human-driven. We believe in building a platform where talent is recognized, opportunities are plentiful, and companies find the best people for their teams.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                  <Heart className="w-8 h-8 text-red-500 mb-3" />
                  <h3 className="font-semibold mb-2">People First</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Our users and community come first in everything we do.</p>
                </div>
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                  <Zap className="w-8 h-8 text-yellow-500 mb-3" />
                  <h3 className="font-semibold mb-2">Speed & Innovation</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">We move fast and stay ahead of market trends.</p>
                </div>
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                  <Globe className="w-8 h-8 text-blue-500 mb-3" />
                  <h3 className="font-semibold mb-2">Global Impact</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">We're building for a global audience with diverse needs.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-white dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Be part of the hiring revolution. Whether you're a talented professional or a growing company, Monky is built for you.
            </p>
            <Link href="/auth/signup" className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Get Started
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
