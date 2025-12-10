"use client";

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bullet } from "@/components/ui/bullet";
import NotificationItem from "./notification-item";
import type { Notification } from "@/types/dashboard";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { useNotifications } from "@/hooks/use-notifications";

interface NotificationsProps {
  initialNotifications?: Notification[];
}

export default function Notifications({
  initialNotifications = [],
}: NotificationsProps) {
  const { user, isLoading } = useAuth();
  const { notifications, addNotification, markAsRead, deleteNotification, clearAll } = useNotifications(user?.id);
  const [showAll, setShowAll] = useState(false);

  // Debug: Log current state
  useEffect(() => {
    console.log("Notifications Component - user:", user?.id, "loading:", isLoading, "notifications count:", notifications.length);
  }, [user, isLoading, notifications.length]);

  // Generate event-based notifications on mount for demo
  useEffect(() => {
    if (!user) return;

    // Load any notifications from localStorage
    const stored = localStorage.getItem("notifications");
    if (!stored && initialNotifications.length === 0) {
      // Seed with some realistic notifications based on current activities
      const seedNotifications: Notification[] = [];

      // Check for pending company setup
      const companies = localStorage.getItem("companies");
      if (!companies || JSON.parse(companies).length === 0) {
        seedNotifications.push({
          id: "notif-setup-1",
          title: "Complete Your Profile",
          message: "Finish setting up your company profile to post jobs",
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          type: "info",
          read: false,
          priority: "medium",
        });
      }

      // Check for job postings
      const jobs = localStorage.getItem("job-postings");
      if (jobs && JSON.parse(jobs).length > 0) {
        seedNotifications.push({
          id: "notif-job-1",
          title: "Job Posted Successfully",
          message: "Your job posting is now live and visible to candidates",
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          type: "success",
          read: false,
          priority: "high",
        });
      }

      // Check for applications
      const apps = localStorage.getItem("applications");
      if (apps && JSON.parse(apps).length > 0) {
        seedNotifications.push({
          id: "notif-app-1",
          title: "New Application Received",
          message: "Someone applied for your Senior Engineer position",
          timestamp: new Date(Date.now() - 10800000).toISOString(),
          type: "success",
          read: true,
          priority: "high",
        });
      }

      // Always show system messages
      seedNotifications.push({
        id: "notif-system-1",
        title: "Welcome to M.O.N.K.Y",
        message: "You're all set! Check out the talent pool or post a job",
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        type: "info",
        read: true,
        priority: "low",
      });

      if (seedNotifications.length > 0) {
        localStorage.setItem("notifications", JSON.stringify(seedNotifications));
      }
    }
  }, [user]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const displayedNotifications = showAll
    ? notifications
    : notifications.slice(0, 3);

  return (
    <Card className="h-full">
      <CardHeader className="flex items-center justify-between pl-3 pr-1">
        <CardTitle className="flex items-center gap-2.5 text-sm font-medium uppercase">
          {unreadCount > 0 ? <Badge>{unreadCount}</Badge> : <Bullet />}
          Notifications
        </CardTitle>
        {notifications.length > 0 && (
          <Button
            className="opacity-50 hover:opacity-100 uppercase"
            size="sm"
            variant="ghost"
            onClick={clearAll}
          >
            Clear All
          </Button>
        )}
      </CardHeader>

      <CardContent className="bg-accent p-1.5 overflow-hidden">
        <div className="space-y-2">
          <AnimatePresence initial={false} mode="popLayout">
            {displayedNotifications.map((notification) => (
              <motion.div
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                key={notification.id}
              >
                <NotificationItem
                  notification={notification}
                  onMarkAsRead={markAsRead}
                  onDelete={deleteNotification}
                />
              </motion.div>
            ))}

            {notifications.length === 0 && (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  No notifications
                </p>
              </div>
            )}

            {notifications.length > 3 && (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAll(!showAll)}
                  className="w-full"
                >
                  {showAll ? "Show Less" : `Show All (${notifications.length})`}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
