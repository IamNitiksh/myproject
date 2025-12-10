"use client"

import React, { createContext, useState, useEffect, useContext, useCallback } from "react"
import { AuthContextType, AuthUser } from "../types/auth"
import { jwtDecode } from "jwt-decode"
import { JwtPayload } from "../lib/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshAccessToken = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })

      if (!res.ok) {
        // If refresh fails, log the user out
        await signOut()
        return null
      }

      const { accessToken: newAccessToken } = await res.json()
      setAccessToken(newAccessToken)
      return newAccessToken
    } catch (error) {
      console.error("Refresh token failed", error)
      await signOut()
      return null
    }
  }, [])

  const loadUserFromToken = useCallback(async () => {
    setIsLoading(true)
    const newAccessToken = await refreshAccessToken()
    if (newAccessToken) {
      try {
        const decoded = jwtDecode<JwtPayload & { email: string; name: string }>(newAccessToken)
        // This is a simplified user object from the token.
        // For the full user object, you might need another API endpoint like /api/users/me
        setUser({
          id: decoded.id,
          email: decoded.email,
          role: decoded.role,
          name: decoded.name || "User", // Add name to your JWT payload for this to work
          createdAt: new Date(decoded.iat! * 1000).toISOString(),
        })
      } catch (e) {
        console.error("Failed to decode token", e)
        await signOut()
      }
    }
    setIsLoading(false)
  }, [refreshAccessToken])

  useEffect(() => {
    loadUserFromToken()
  }, [loadUserFromToken])

  const handleAuthResponse = async (res: Response) => {
    if (!res.ok) {
      const data = await res.json()
      throw new Error(data.error || "Authentication failed")
    }
    const { user: userData, accessToken: newAccessToken } = await res.json()
    setUser(userData)
    setAccessToken(newAccessToken)
  }

  const signUp = async (data: { email: string; password?: string; name: string; role?: string; skills?: string[] }) => {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "signup", ...data }),
    })
    await handleAuthResponse(res)
  }

  const signIn = async (email: string, password: string) => {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", email, password }),
    })
    await handleAuthResponse(res)
  }

  const signOut = async () => {
    setUser(null)
    setAccessToken(null)
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error("Failed to logout from server", error);
    }
  }

  const isAdmin = () => {
    return user?.role === "admin"
  }

  const value = {
    user,
    isLoading,
    accessToken,
    signUp,
    signIn,
    signOut,
    isAdmin,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider