"use client"

import DashboardPageLayout from "@/components/dashboard/layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import BracketsIcon from "@/components/icons/brackets"
import { Search, Send } from "lucide-react"
import { useState } from "react"

// Mock messages data
const mockConversations = [
  {
    id: "conv-1",
    participantName: "MATI",
    participantTitle: "Full Stack Developer",
    participantAvatar: "/avatars/user_mati.png",
    lastMessage: "Thanks for the offer! I'm very interested.",
    lastMessageTime: "2 hours ago",
    unread: 1,
    messages: [
      {
        id: "msg-1",
        sender: "employer",
        text: "Hi MATI! We'd love to have you on our team.",
        timestamp: "10:30 AM",
      },
      {
        id: "msg-2",
        sender: "candidate",
        text: "Thanks for the offer! I'm very interested.",
        timestamp: "10:45 AM",
      },
    ],
  },
  {
    id: "conv-2",
    participantName: "KRIMSON",
    participantTitle: "UI/UX Designer",
    participantAvatar: "/avatars/user_krimson.png",
    lastMessage: "Can you tell me more about the project?",
    lastMessageTime: "1 day ago",
    unread: 0,
    messages: [
      {
        id: "msg-3",
        sender: "employer",
        text: "We're looking for a design systems specialist.",
        timestamp: "Yesterday",
      },
      {
        id: "msg-4",
        sender: "candidate",
        text: "Can you tell me more about the project?",
        timestamp: "Yesterday",
      },
    ],
  },
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = mockConversations.filter((conv) =>
    conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // In a real app, this would send the message
      console.log("Sending:", messageInput)
      setMessageInput("")
    }
  }

  return (
    <DashboardPageLayout
      header={{
        title: "Messages",
        description: "Communicate with candidates and employers",
        icon: BracketsIcon,
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-96">
        {/* Conversations List */}
        <Card className="lg:col-span-1 flex flex-col">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 p-2">
            {filteredConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  selectedConversation.id === conv.id ? "bg-primary/20" : "hover:bg-muted"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={conv.participantAvatar || "/placeholder.svg"}
                    alt={conv.participantName}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{conv.participantName}</p>
                    <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {conv.unread}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b flex items-center gap-3">
            <img
              src={selectedConversation.participantAvatar || "/placeholder.svg"}
              alt={selectedConversation.participantName}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-semibold">{selectedConversation.participantName}</p>
              <p className="text-xs text-muted-foreground">{selectedConversation.participantTitle}</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {selectedConversation.messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "employer" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.sender === "employer" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.sender === "employer" ? "text-primary-foreground/70" : "text-muted-foreground"
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t flex gap-2">
            <Input
              placeholder="Type your message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage()
                }
              }}
            />
            <Button onClick={handleSendMessage} disabled={!messageInput.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </div>
    </DashboardPageLayout>
  )
}
