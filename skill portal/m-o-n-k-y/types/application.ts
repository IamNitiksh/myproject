// Application model and types
export interface Application {
  id: string
  jobId: string
  jobTitle: string
  applicantId: string
  applicantName: string
  applicantEmail: string
  employerId: string
  companyName?: string
  status: "pending" | "accepted" | "rejected" | "interview_scheduled" | "offer_sent"
  coverLetter?: string
  appliedAt: string
  respondedAt?: string
  interviewDate?: string
  interviewTime?: string
  interviewLink?: string
  notes?: string
}

export interface ApplicationCreateRequest {
  jobId: string
  coverLetter?: string
}

export interface ApplicationUpdateRequest {
  status?: "pending" | "accepted" | "rejected" | "interview_scheduled" | "offer_sent"
  interviewDate?: string
  interviewTime?: string
  interviewLink?: string
  notes?: string
}
