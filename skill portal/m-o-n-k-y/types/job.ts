// Job model and types
export interface Job {
  id: string
  title: string
  description: string
  budget: number
  budgetType?: "fixed" | "hourly" // fixed or hourly
  skillsRequired: string[] // Array of skill names
  location: string
  level?: "entry" | "intermediate" | "expert" // Experience level
  duration?: string // e.g., "3 months", "ongoing"
  postedBy: string // User ID of employer
  company?: string // Company name or ID
  status: "open" | "closed" | "filled"
  applications: string[] // Array of application IDs
  createdAt: string
  updatedAt: string
}

export interface JobCreateRequest {
  title: string
  description: string
  budget: number
  budgetType?: "fixed" | "hourly"
  skillsRequired: string[]
  location: string
  level?: "entry" | "intermediate" | "expert"
  duration?: string
}
