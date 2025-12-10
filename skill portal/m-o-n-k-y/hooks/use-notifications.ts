import { useState, useEffect } from "react"
import type { Notification } from "@/types/dashboard"

export function useNotifications(userId?: string) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load notifications from localStorage and API
    const loadNotifications = async () => {
      try {
        // First try to load from localStorage (persisted notifications)
        const localNotifs = localStorage.getItem("notifications")
        if (localNotifs) {
          const parsed = JSON.parse(localNotifs)
          setNotifications(parsed)
        }

        // Then fetch fresh notifications from API
        if (userId) {
          const res = await fetch(`/api/notifications?userId=${userId}`)
          if (res.ok) {
            const data = await res.json()
            setNotifications(data)
            // Persist to localStorage
            localStorage.setItem("notifications", JSON.stringify(data))
          }
        }
      } catch (error) {
        console.error("Failed to load notifications:", error)
        // Fallback to localStorage only
        const localNotifs = localStorage.getItem("notifications")
        if (localNotifs) {
          setNotifications(JSON.parse(localNotifs))
        }
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [userId])

  const addNotification = (notif: Omit<Notification, "id" | "timestamp">) => {
    const newNotif: Notification = {
      ...notif,
      id: `notif-${Date.now()}`,
      timestamp: new Date().toISOString(),
    }
    setNotifications((prev) => [newNotif, ...prev])
    // Persist to localStorage
    try {
      const current = localStorage.getItem("notifications")
      const all = current ? JSON.parse(current) : []
      localStorage.setItem("notifications", JSON.stringify([newNotif, ...all]))
    } catch (e) {
      console.warn("Failed to persist notification", e)
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
    // Persist change
    try {
      localStorage.setItem("notifications", JSON.stringify(notifications))
    } catch (e) {
      console.warn("Failed to persist mark as read", e)
    }
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    // Persist change
    try {
      const updated = notifications.filter((n) => n.id !== id)
      localStorage.setItem("notifications", JSON.stringify(updated))
    } catch (e) {
      console.warn("Failed to persist delete", e)
    }
  }

  const clearAll = () => {
    setNotifications([])
    try {
      localStorage.removeItem("notifications")
    } catch (e) {
      console.warn("Failed to clear notifications", e)
    }
  }

  return {
    notifications,
    loading,
    addNotification,
    markAsRead,
    deleteNotification,
    clearAll,
  }
}
