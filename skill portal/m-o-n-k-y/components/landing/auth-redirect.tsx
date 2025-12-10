"use client"

import { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function AuthRedirect() {
  const { user, isLoading } = useAuth() as any
  const router = useRouter()
  const redirectedRef = useRef(false)

  useEffect(() => {
    // Don't redirect while auth is loading or if already redirected
    if (isLoading || redirectedRef.current) return

    if (user && !redirectedRef.current) {
      redirectedRef.current = true
      // Redirect based on user role: employer/company users go to /dashboard/employer, jobseekers to /dashboard/jobseeker
      const userType = user.userType || user.role
      const isDashboardRoute = userType === "employer" || userType === "company"
      const targetPath = isDashboardRoute ? "/dashboard/employer" : "/dashboard/jobseeker"
      router.push(targetPath)
    }
  }, [user, isLoading, router])

  return null
}
