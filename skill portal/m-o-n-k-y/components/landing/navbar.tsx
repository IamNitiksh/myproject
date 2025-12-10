"use client"

import Link from "next/link"
import { useAuth } from "../../lib/auth-context"

export default function Navbar() {
  const { user, signOut } = useAuth() as any

  const isLoggedIn = !!user

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Monky</Link>
          <nav className="hidden md:flex items-center gap-4 text-slate-700 dark:text-slate-300">
            <Link href="/features" className="hover:underline">Features</Link>
            <Link href="/enterprise" className="hover:underline">Enterprise</Link>
            <Link href="/team" className="hover:underline">Team</Link>
            <Link href="/roadmap" className="hover:underline">Roadmap</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/policy" className="hover:underline">Policy</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {!isLoggedIn ? (
            <>
              <Link href="/auth/signin" className="px-4 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">Log in</Link>
              <Link href="/auth/signup" className="px-4 py-2 rounded-md text-sm font-semibold bg-slate-900 text-white hover:opacity-95">Register</Link>
            </>
          ) : (
            <>
              <Link href="/dashboard" className="px-3 py-2 text-sm rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">Dashboard</Link>
              <Link href="/profile" className="px-3 py-2 text-sm rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">Profile</Link>
              <button onClick={() => signOut()} className="px-3 py-2 text-sm rounded-md bg-red-600 text-white hover:opacity-95">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
