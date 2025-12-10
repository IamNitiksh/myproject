"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Mail, Lock, User, Building2, ArrowRight } from "lucide-react"

export default function SignUpPage() {
  const router = useRouter()
  const [userType, setUserType] = useState<"jobseeker" | "employer">("jobseeker")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [adminCode, setAdminCode] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match")
      return
    }

    setLoading(true)
    setTimeout(() => {
      // Build the auth-user shape and persist for session restore
      const id = `user-${Date.now()}`
      const role = adminCode === "MONKY-SUPER" ? "superadmin" : adminCode === "MONKY-ADMIN" ? "admin" : userType === "employer" ? "company" : "user"
      const newUser = {
        id,
        name: formData.name,
        email: formData.email,
        userType,
        role,
        createdAt: new Date().toISOString(),
      }

      // add to global users list for admin management
      try {
        const usersRaw = localStorage.getItem("users")
        const users = usersRaw ? JSON.parse(usersRaw) : []
        users.push(newUser)
        localStorage.setItem("users", JSON.stringify(users))
      } catch (e) {
        console.warn("Could not persist users list", e)
      }

      // Set auth session keys used by AuthProvider
      localStorage.setItem("auth-user", JSON.stringify(newUser))
      localStorage.setItem("auth-access-token", `local-${Date.now()}`)
      localStorage.setItem("auth-refresh-token", `refresh-${Date.now()}`)

      setLoading(false)
      router.push(userType === "jobseeker" ? "/profile/setup" : "/company/setup")
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold mb-2">Create Account</h1>
          <p className="text-muted-foreground">Join our talent marketplace today</p>
        </div>

        <Card className="p-8 border border-primary/10">
          {/* User Type Selection */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button
              onClick={() => setUserType("jobseeker")}
              className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                userType === "jobseeker" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-sm font-semibold">Job Seeker</span>
            </button>
            <button
              onClick={() => setUserType("employer")}
              className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                userType === "employer" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
              }`}
            >
              <Building2 className="w-5 h-5" />
              <span className="text-sm font-semibold">Employer</span>
            </button>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Name Field */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-primary/60" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-secondary/50 border border-border rounded-lg pl-10 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-primary/60" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-secondary/50 border border-border rounded-lg pl-10 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-primary/60" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-secondary/50 border border-border rounded-lg pl-10 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-primary/60" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-secondary/50 border border-border rounded-lg pl-10 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                  required
                />
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="rounded mt-1" required />
              <span className="text-sm text-muted-foreground">
                I agree to the{" "}
                <Link href="#" className="text-primary hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Optional Admin Code (for testing/initial admin) */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Admin Code (optional)</label>
              <div className="relative">
                <input
                  type="text"
                  name="adminCode"
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  placeholder="Enter admin code to create admin account"
                  className="w-full bg-secondary/50 border border-border rounded-lg pl-4 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Use <code>MONKY-ADMIN</code> to create an admin or <code>MONKY-SUPER</code> for super admin (testing only)</p>
            </div>

            {/* Sign Up Button */}
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mt-6"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"} {!loading && <ArrowRight className="w-4 h-4" />}
            </Button>
          </form>

          {/* Sign In Link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-primary hover:underline font-semibold">
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
