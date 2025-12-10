"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { AuthUser, AuthContextType } from "@/types/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [refreshToken, setRefreshToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [sessionTimeout] = useState(24 * 60 * 60 * 1000) // 24 hours in ms

  // Restore session on mount and keep session alive
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedUser = localStorage.getItem("auth-user")
        const storedAccessToken = localStorage.getItem("auth-access-token")
        const storedRefreshToken = localStorage.getItem("auth-refresh-token")
        const lastActivityTime = localStorage.getItem("auth-last-activity")

        // Check if session is still valid (not expired)
        if (lastActivityTime) {
          const timeSinceLastActivity = Date.now() - parseInt(lastActivityTime)
          if (timeSinceLastActivity > sessionTimeout) {
            console.log("Session expired")
            localStorage.removeItem("auth-user")
            localStorage.removeItem("auth-access-token")
            localStorage.removeItem("auth-refresh-token")
            localStorage.removeItem("auth-last-activity")
            setIsLoading(false)
            return
          }
        }

        if (storedUser && storedAccessToken) {
          try {
            const parsed: AuthUser = JSON.parse(storedUser)
            setUser(parsed)
            setAccessToken(storedAccessToken)
            setRefreshToken(storedRefreshToken)
            // Update last activity time
            localStorage.setItem("auth-last-activity", Date.now().toString())
          } catch (e) {
            console.error("Failed parsing stored auth-user", e)
            localStorage.removeItem("auth-user")
          }
        }
      } catch (error) {
        console.error("Session restore error:", error)
        // Clear corrupted tokens
        localStorage.removeItem("auth-user")
        localStorage.removeItem("auth-access-token")
        localStorage.removeItem("auth-refresh-token")
        localStorage.removeItem("auth-last-activity")
      } finally {
        setIsLoading(false)
      }
    }
    restoreSession()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionTimeout])  // Remove 'user' from dependency array to prevent infinite loop

  // Set up activity tracking to keep session alive
  useEffect(() => {
    const handleActivity = () => {
      if (user) {
        localStorage.setItem("auth-last-activity", Date.now().toString())
      }
    }

    // Track user activity
    const events = ["mousedown", "keydown", "scroll", "touchstart"]
    events.forEach((event) => {
      document.addEventListener(event, handleActivity, true)
    })

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity, true)
      })
    }
  }, [user])

  const signUp = async (
    email: string,
    password: string,
    name: string,
    userType: "jobseeker" | "employer",
    adminCode?: string,
  ) => {
    setIsLoading(true)
    try {
      // NOTE: This app uses localStorage-backed mock auth for many pages.
      // If there's a real API available the fetch flow above can be used.

      // Build a local user object and persist tokens for restore
      const role = adminCode === "MONKY-SUPER" ? "superadmin" : adminCode === "MONKY-ADMIN" ? "admin" : userType === "employer" ? "company" : "user"
      const newUser: AuthUser = {
        id: `user-${Date.now()}`,
        email,
        name,
        userType,
        role: role as AuthUser["role"],
        createdAt: new Date().toISOString(),
      }

      const dummyAccessToken = `local-${Date.now()}`
      const dummyRefreshToken = `refresh-${Date.now()}`

      setUser(newUser)
      setAccessToken(dummyAccessToken)
      setRefreshToken(dummyRefreshToken)
      localStorage.setItem("auth-user", JSON.stringify(newUser))
      localStorage.setItem("auth-access-token", dummyAccessToken)
      localStorage.setItem("auth-refresh-token", dummyRefreshToken)
      localStorage.setItem("auth-last-activity", Date.now().toString())

      // Add to global users list for admin management (mock)
      try {
        const usersRaw = localStorage.getItem("users")
        const users = usersRaw ? JSON.parse(usersRaw) : []
        users.push(newUser)
        localStorage.setItem("users", JSON.stringify(users))
      } catch (e) {
        console.warn("Could not persist users list", e)
      }
    } catch (error) {
      console.error("Sign up error:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Use a simple localStorage-backed lookup for mock sign-in
      const usersRaw = localStorage.getItem("users")
      const users = usersRaw ? JSON.parse(usersRaw) : []
      // Try to find user by email
      const found = users.find((u: any) => u.email === email)
      if (!found) throw new Error("Invalid credentials (mock)")

      const newUser: AuthUser = {
        id: found.id,
        email: found.email,
        name: found.name,
        userType: found.userType || (found.role === "company" ? "employer" : "jobseeker"),
        role: found.role,
        companyId: found.companyId,
        createdAt: found.createdAt || new Date().toISOString(),
      }

      const dummyAccessToken = `local-${Date.now()}`
      const dummyRefreshToken = `refresh-${Date.now()}`

      setUser(newUser)
      setAccessToken(dummyAccessToken)
      setRefreshToken(dummyRefreshToken)
      localStorage.setItem("auth-user", JSON.stringify(newUser))
      localStorage.setItem("auth-access-token", dummyAccessToken)
      localStorage.setItem("auth-refresh-token", dummyRefreshToken)
      localStorage.setItem("auth-last-activity", Date.now().toString())
    } catch (error) {
      console.error("Sign in error:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async () => {
    try {
      if (refreshToken) {
        await fetch("/api/auth/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        }).catch(() => {}) // ignore network errors on logout
      }
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setUser(null)
      setAccessToken(null)
      setRefreshToken(null)
      localStorage.removeItem("auth-user")
      localStorage.removeItem("auth-access-token")
      localStorage.removeItem("auth-refresh-token")
      localStorage.removeItem("auth-last-activity")
      localStorage.removeItem("notifications")
      // Redirect to login page
      router.push("/auth/signin")
    }
  }

  const refreshAccessToken = async () => {
    try {
      if (!refreshToken) throw new Error("No refresh token")
      const response = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      })
      if (!response.ok) throw new Error("Refresh failed")
      const data = await response.json()
      setAccessToken(data.accessToken)
      localStorage.setItem("auth-access-token", data.accessToken)
      return data.accessToken
    } catch (error) {
      console.error("Token refresh error:", error)
      signOut()
      return null
    }
  }

  const isAdmin = () => !!user && (user.role === "admin" || user.role === "superadmin")
  const isSuperAdmin = () => !!user && user.role === "superadmin"

  const setUserRole = (role: "user" | "company" | "admin" | "superadmin") => {
    if (!user) return
    const updated = { ...user, role }
    setUser(updated)
    try {
      localStorage.setItem("auth-user", JSON.stringify(updated))
      // update in users list as well
      const usersRaw = localStorage.getItem("users")
      const users = usersRaw ? JSON.parse(usersRaw) : []
      const idx = users.findIndex((u: any) => u.id === user.id)
      if (idx >= 0) {
        users[idx] = { ...users[idx], role }
        localStorage.setItem("users", JSON.stringify(users))
      }
    } catch (e) {
      console.warn("failed to persist role change", e)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signUp, signIn, signOut, accessToken, refreshToken, refreshAccessToken, isAdmin, isSuperAdmin, setUserRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  // Graceful fallback if context is not available
  if (!context) {
    console.warn("useAuth must be used within AuthProvider; returning defaults")
    return {
      user: null,
      isLoading: false,
      signUp: async () => { throw new Error("AuthProvider not found") },
      signIn: async () => { throw new Error("AuthProvider not found") },
      signOut: async () => {},
      accessToken: null,
      refreshToken: null,
      refreshAccessToken: async () => null,
      isAdmin: () => false,
      isSuperAdmin: () => false,
      setUserRole: undefined,
    }
  }
  return context
}
