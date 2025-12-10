// Message model and types
export interface Message {
  id: string
  senderId: string
  senderName: string
  receiverId: string
  receiverName: string
  content: string
  attachmentUrl?: string
  read: boolean
  createdAt: string
}

export interface MessageCreateRequest {
  receiverId: string
  content: string
  attachmentUrl?: string
}

export interface Notification {
  id: string
  userId: string
  type: "job_match" | "application_received" | "application_status" | "message" | "offer_sent" | "interview_scheduled"
  title: string
  description: string
  relatedId?: string // Job ID, Application ID, Message ID, etc.
  read: boolean
  createdAt: string
}

export interface Review {
  id: string
  reviewerId: string
  reviewerName: string
  revieweeId: string
  rating: number // 1-5
  comment: string
  jobTitle?: string
  createdAt: string
}
