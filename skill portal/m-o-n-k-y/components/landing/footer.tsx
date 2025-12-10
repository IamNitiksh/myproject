import Link from "next/link"

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50 dark:bg-slate-900 border-t dark:border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:justify-between gap-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Monky</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Connecting talent with great companies.</p>
          </div>

          <div className="flex gap-6">
            <div>
              <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200">Product</h4>
              <ul className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="/features">Features</Link></li>
                <li><Link href="/enterprise">Enterprise</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200">Company</h4>
              <ul className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="/about">About</Link></li>
                <li><Link href="/team">Team</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-sm text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Monky. All rights reserved.</div>
      </div>
    </footer>
  )
}
