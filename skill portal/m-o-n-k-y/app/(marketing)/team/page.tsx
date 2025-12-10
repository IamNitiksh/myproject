import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import { Users, Target, Zap } from "lucide-react"

export default function TeamPage() {
  const members = [
    { name: "Alex Johnson", role: "Founder & CEO", bio: "Ex-Google, passionate about fixing hiring" },
    { name: "Rina Patel", role: "Head of Product", bio: "8 years in product, 3 startups" },
    { name: "Sam Lee", role: "Lead Engineer", bio: "Full-stack engineer, loves building scalable systems" },
    { name: "Maya Chandra", role: "Head of Operations", bio: "Operational excellence enthusiast" },
    { name: "James Wilson", role: "Community Lead", bio: "Building the Monky community" },
    { name: "Sofia Rodriguez", role: "Design Lead", bio: "User-centered design advocate" },
  ]

  const values = [
    { icon: Target, title: "Mission-Driven", desc: "We believe in making hiring fairer and more human" },
    { icon: Zap, title: "Fast & Innovative", desc: "We move quickly and stay ahead of market trends" },
    { icon: Users, title: "People First", desc: "Our users and team are at the center of everything" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A diverse group of passionate builders, designers, and operators building the future of hiring.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, i) => (
                <div key={i} className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <value.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Leadership Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {members.map((m) => (
                <div key={m.name} className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-400 transition-all text-center">
                  <div className="h-32 w-32 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold">{m.name}</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">{m.role}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{m.bio}</p>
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
