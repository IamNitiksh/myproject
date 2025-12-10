import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import { Mail, MessageSquare, Phone } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Get in touch with our team.
            </p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-all">
                <Mail className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-slate-600 dark:text-slate-400">support@monky.app</p>
              </div>
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-all">
                <MessageSquare className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Live Chat</h3>
                <p className="text-slate-600 dark:text-slate-400">Available 9am-6pm EST</p>
              </div>
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-all">
                <Phone className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Enterprise Sales</h3>
                <p className="text-slate-600 dark:text-slate-400">sales@monky.app</p>
              </div>
            </div>

            {/* Form Section */}
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Send us a message</h2>
              <div className="bg-white dark:bg-slate-900/50 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Name</label>
                      <input type="text" className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email</label>
                      <input type="email" className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="your@email.com" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Subject</label>
                    <input type="text" className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="How can we help?" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Message</label>
                    <textarea className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition h-40" placeholder="Your message..."></textarea>
                  </div>

                  <button type="submit" className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="py-20 bg-white dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-2">How long does support take to respond?</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">We typically respond within 24 hours during business days. Priority support members get responses within 2 hours.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Is there a phone support line?</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Phone support is available for enterprise clients. Contact our sales team to learn more.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">What's your SLA for uptime?</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">We maintain 99.9% uptime SLA. Enterprise customers receive enhanced monitoring and priority support.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">How do I report a security issue?</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Please email security@monky.app with details. We take security seriously and respond promptly.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
