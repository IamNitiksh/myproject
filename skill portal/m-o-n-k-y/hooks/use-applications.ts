import { useState, useCallback } from "react"

export interface Application {
  id: string
  jobId: string
  candidateId: string
  candidateName: string
  candidateEmail: string
  resume?: string
  coverLetter?: string
  status: "applied" | "reviewing" | "rejected" | "accepted"
  appliedAt: string
  updatedAt: string
}

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([])

  // Load applications from localStorage
  const loadApplications = useCallback(() => {
    try {
      const stored = localStorage.getItem("applications")
      if (stored) {
        const apps = JSON.parse(stored)
        setApplications(apps)
        return apps
      }
    } catch (e) {
      console.warn("Failed to load applications", e)
    }
    return []
  }, [])

  // Create a new application
  const createApplication = useCallback(
    (jobId: string, candidateId: string, candidateName: string, candidateEmail: string, resume?: string, coverLetter?: string): Application => {
      const newApp: Application = {
        id: `app-${Date.now()}`,
        jobId,
        candidateId,
        candidateName,
        candidateEmail,
        resume,
        coverLetter,
        status: "applied",
        appliedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      try {
        const current = applications
        const updated = [newApp, ...current]
        localStorage.setItem("applications", JSON.stringify(updated))
        setApplications(updated)
      } catch (e) {
        console.warn("Failed to save application", e)
      }

      return newApp
    },
    [applications]
  )

  // Update application status
  const updateApplicationStatus = useCallback(
    (appId: string, status: Application["status"]) => {
      const updated = applications.map((app) =>
        app.id === appId
          ? { ...app, status, updatedAt: new Date().toISOString() }
          : app
      )
      try {
        localStorage.setItem("applications", JSON.stringify(updated))
        setApplications(updated)
      } catch (e) {
        console.warn("Failed to update application", e)
      }
    },
    [applications]
  )

  // Get applications for a job
  const getApplicationsByJobId = useCallback(
    (jobId: string) => applications.filter((app) => app.jobId === jobId),
    [applications]
  )

  // Get applications by candidate
  const getApplicationsByCandidate = useCallback(
    (candidateId: string) => applications.filter((app) => app.candidateId === candidateId),
    [applications]
  )

  return {
    applications,
    loadApplications,
    createApplication,
    updateApplicationStatus,
    getApplicationsByJobId,
    getApplicationsByCandidate,
  }
}
