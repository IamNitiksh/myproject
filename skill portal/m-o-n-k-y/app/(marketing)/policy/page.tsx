import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function PolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Legal Policies</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">Your privacy and rights matter to us.</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Privacy Policy</h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-400">
                <p>
                  We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
                </p>
                
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mt-6">Information We Collect</h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>Profile information (name, email, location, skills)</li>
                  <li>Portfolio and work history</li>
                  <li>Communication data (messages, offers)</li>
                  <li>Usage analytics and website interaction data</li>
                </ul>

                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mt-6">How We Use Your Data</h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>To provide and improve our services</li>
                  <li>To match talent with opportunities</li>
                  <li>To communicate with you about your account</li>
                  <li>To comply with legal obligations</li>
                </ul>

                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mt-6">Your Rights</h3>
                <p>
                  You have the right to access, modify, or delete your personal data at any time. Contact us at privacy@monky.app for data-related requests.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-12">
              <h2 className="text-3xl font-bold mb-4">Terms of Service</h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-400">
                <p>
                  By using Monky, you agree to these Terms of Service. If you don't agree with any part of these terms, please don't use our platform.
                </p>
                
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mt-6">User Responsibilities</h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Not use our platform for illegal or harmful purposes</li>
                </ul>

                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mt-6">Intellectual Property</h3>
                <p>
                  All content on Monky (logos, design, text, graphics) is owned by Monky and protected by international copyright laws. Users retain rights to their own content.
                </p>

                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mt-6">Limitation of Liability</h3>
                <p>
                  Monky is provided "as is" without warranties. We're not liable for indirect, incidental, or consequential damages arising from your use of our platform.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-12">
              <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
              <p className="text-slate-600 dark:text-slate-400">
                For privacy or policy questions, email us at <a href="mailto:legal@monky.app" className="text-blue-600 dark:text-blue-400 hover:underline">legal@monky.app</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
