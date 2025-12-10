// Job Portal Data Types

export interface Skill {
  id: string
  name: string
  proficiency: "beginner" | "intermediate" | "advanced" | "expert"
  endorsements: number
  yearsOfExperience: number
}

export interface UserProfile {
  id: string
  name: string
  title: string
  bio: string
  avatar: string
  skills: Skill[]
  hourlyRate: number
  location: string
  joinDate: string
  rating: number
  totalJobs: number
  isAvailable: boolean
  userType: "jobseeker" | "employer"
}

export interface HiringOffer {
  id: string
  fromUserId: string
  toUserId: string
  jobTitle: string
  description: string
  budget: number
  status: "pending" | "accepted" | "rejected" | "completed"
  createdAt: string
}

export interface JobPortalData {
  users: UserProfile[]
  offers: HiringOffer[]
}
