"use client"

import { useState } from "react"
import { Search, Send, Phone, Video, Info, Paperclip, MonitorPlay as EmojiHappy } from "lucide-react"

interface Message {
  id: string
  senderId: string
  senderName: string
  senderAvatar: string
  content: string
  timestamp: Date
  isRead: boolean
}

interface Conversation {
  id: string
  userId: string
  userName: string
  userAvatar: string
  userTitle: string
  lastMessage: string
  lastMessageTime: Date
  unreadCount: number
  isOnline: boolean
  messages: Message[]
}

export default function InboxPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [newMessage, setNewMessage] = useState("")

  // Mock conversations
  const conversations: Conversation[] = [
    {
      id: "1",
      userId: "user1",
      userName: "Sarah Johnson",
      userAvatar: "/placeholder.svg?key=s41xh",
      userTitle: "Senior Product Manager at TechCorp",
      lastMessage: "Interested in your frontend expertise! Would love to discuss...",
      lastMessageTime: new Date(Date.now() - 5 * 60000),
      unreadCount: 2,
      isOnline: true,
      messages: [
        {
          id: "m1",
          senderId: "user1",
          senderName: "Sarah Johnson",
          senderAvatar: "/placeholder.svg?key=s41xh",
          content: "Hi! I saw your profile and your React experience looks amazing!",
          timestamp: new Date(Date.now() - 30 * 60000),
          isRead: true,
        },
        {
          id: "m2",
          senderId: "user1",
          senderName: "Sarah Johnson",
          senderAvatar: "/placeholder.svg?key=s41xh",
          content: "Interested in your frontend expertise! Would love to discuss our upcoming project.",
          timestamp: new Date(Date.now() - 5 * 60000),
          isRead: false,
        },
      ],
    },
    {
      id: "2",
      userId: "user2",
      userName: "Mike Chen",
      userAvatar: "/placeholder.svg?key=4hc8k",
      userTitle: "Founder at CloudSync Innovations",
      lastMessage: "When can you start? We need someone ASAP",
      lastMessageTime: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
      unreadCount: 1,
      isOnline: true,
      messages: [],
    },
    {
      id: "3",
      userId: "user3",
      userName: "Emma Davis",
      userAvatar: "/placeholder.svg?key=mj4vk",
      userTitle: "UX Lead at DesignStudio Pro",
      lastMessage: "Love your design system portfolio!",
      lastMessageTime: new Date(Date.now() - 2.5 * 60 * 60 * 1000),
      unreadCount: 0,
      isOnline: false,
      messages: [],
    },
  ]

  const activeConversation = conversations.find((c) => c.id === selectedConversation)
  const filteredConversations = conversations.filter(
    (c) =>
      c.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.userTitle.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      // In production, send message to backend
      setNewMessage("")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="h-screen flex max-md:flex-col">
        {/* Conversation List */}
        <div
          className={`w-80 max-md:w-full max-md:border-b md:border-r border-border flex flex-col bg-gradient-to-br from-background to-background/50 ${selectedConversation && "max-md:hidden"}`}
        >
          {/* Header */}
          <div className="p-4 border-b border-border">
            <h1 className="text-2xl font-display font-bold mb-4">Messages</h1>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full bg-secondary/50 border border-border rounded-lg pl-9 pr-3 py-2 text-sm placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">
                <p>No conversations yet</p>
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`w-full p-4 border-b border-border hover:bg-secondary/50 transition text-left ${
                    selectedConversation === conversation.id ? "bg-secondary" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative flex-shrink-0">
                      <img
                        src={conversation.userAvatar || "/placeholder.svg"}
                        alt={conversation.userName}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {conversation.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-background" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold truncate">{conversation.userName}</h3>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {conversation.lastMessageTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mb-1">{conversation.userTitle}</p>
                      <p
                        className={`text-sm truncate ${conversation.unreadCount > 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`}
                      >
                        {conversation.lastMessage}
                      </p>
                    </div>

                    {conversation.unreadCount > 0 && (
                      <div className="flex-shrink-0 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground">
                        {conversation.unreadCount}
                      </div>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        {selectedConversation ? (
          activeConversation && (
            <div className="flex-1 flex flex-col bg-background max-md:flex">
              {/* Chat Header */}
              <div className="border-b border-border p-4 flex items-center justify-between bg-card">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedConversation(null)}
                    className="md:hidden text-primary hover:bg-secondary p-2 rounded-lg transition"
                  >
                    ← Back
                  </button>
                  <div className="relative">
                    <img
                      src={activeConversation.userAvatar || "/placeholder.svg"}
                      alt={activeConversation.userName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    {activeConversation.isOnline && (
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border-2 border-background" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-semibold">{activeConversation.userName}</h2>
                    <p className="text-xs text-muted-foreground">
                      {activeConversation.isOnline ? "Online" : "Offline"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-secondary rounded-lg transition">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <button className="p-2 hover:bg-secondary rounded-lg transition">
                    <Video className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <button className="p-2 hover:bg-secondary rounded-lg transition">
                    <Info className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {activeConversation.messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="text-5xl mb-3">👋</div>
                    <h3 className="font-semibold mb-1">Start a conversation</h3>
                    <p className="text-muted-foreground text-sm">Say hello and tell them about yourself</p>
                  </div>
                ) : (
                  activeConversation.messages.map((msg) => (
                    <div key={msg.id} className="flex gap-3">
                      <img
                        src={msg.senderAvatar || "/placeholder.svg"}
                        alt={msg.senderName}
                        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div>
                        <div className="bg-secondary/50 rounded-lg px-4 py-2 max-w-xs">
                          <p className="text-sm">{msg.content}</p>
                        </div>
                        <span className="text-xs text-muted-foreground mt-1">{msg.timestamp.toLocaleTimeString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Message Input */}
              <div className="border-t border-border p-4 bg-card">
                <div className="flex items-end gap-3">
                  <button className="p-2 hover:bg-secondary rounded-lg transition text-muted-foreground">
                    <Paperclip className="w-5 h-5" />
                  </button>

                  <div className="flex-1 relative">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                      placeholder="Type a message..."
                      rows={1}
                      className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 resize-none max-h-24"
                    />
                  </div>

                  <button className="p-2 hover:bg-secondary rounded-lg transition text-muted-foreground">
                    <EmojiHappy className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="p-2 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition text-primary-foreground"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="flex-1 flex items-center justify-center bg-background max-md:hidden">
            <div className="text-center">
              <div className="text-5xl mb-4">💬</div>
              <h2 className="text-2xl font-display font-bold mb-2">Select a conversation</h2>
              <p className="text-muted-foreground">Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
