"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar } from "@/components/ui/avatar"
import { User, Send, MessageSquare } from "lucide-react"

interface MessageInterfaceProps {
  userId: string
  doctors: any[]
  existingMessages: any[]
}

export function MessageInterface({ userId, doctors, existingMessages }: MessageInterfaceProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null)
  const [messages, setMessages] = useState(existingMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  const conversationMessages = selectedDoctor
    ? messages.filter(
        (m: any) =>
          (m.sender_id === userId && m.receiver_id === selectedDoctor) ||
          (m.sender_id === selectedDoctor && m.receiver_id === userId),
      )
    : []

  useEffect(() => {
    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `sender_id=eq.${userId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new])
        },
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `receiver_id=eq.${userId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new])
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId, supabase])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [conversationMessages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedDoctor) return

    setIsLoading(true)
    try {
      const { error } = await supabase.from("messages").insert({
        sender_id: userId,
        receiver_id: selectedDoctor,
        message_text: newMessage,
        is_read: false,
      })

      if (error) throw error
      setNewMessage("")
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-250px)]">
      {/* Doctor List */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-lg">Doctors</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[500px]">
            {doctors.map((doctor) => (
              <button
                key={doctor.id}
                onClick={() => setSelectedDoctor(doctor.id)}
                className={`w-full p-4 flex items-center gap-3 hover:bg-slate-50 transition-colors border-b ${
                  selectedDoctor === doctor.id ? "bg-teal-50 border-l-4 border-l-teal-600" : ""
                }`}
              >
                <Avatar className="h-10 w-10">
                  {doctor.avatar_url ? (
                    <img
                      src={doctor.avatar_url || "/placeholder.svg"}
                      alt={doctor.full_name}
                      className="object-cover"
                    />
                  ) : (
                    <div className="bg-teal-100 h-full w-full flex items-center justify-center">
                      <User className="h-5 w-5 text-teal-600" />
                    </div>
                  )}
                </Avatar>
                <div className="text-left flex-1">
                  <p className="font-medium text-sm text-slate-900">{doctor.full_name}</p>
                  <p className="text-xs text-slate-600">{doctor.doctor_profiles?.[0]?.specialization}</p>
                </div>
              </button>
            ))}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Messages Area */}
      <Card className="lg:col-span-3 flex flex-col">
        {selectedDoctor ? (
          <>
            <CardHeader className="border-b">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <div className="bg-teal-100 h-full w-full flex items-center justify-center">
                    <User className="h-5 w-5 text-teal-600" />
                  </div>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{doctors.find((d) => d.id === selectedDoctor)?.full_name}</CardTitle>
                  <p className="text-sm text-slate-600">
                    {doctors.find((d) => d.id === selectedDoctor)?.doctor_profiles?.[0]?.specialization}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1 p-6 overflow-hidden">
              <ScrollArea className="h-[400px] pr-4" ref={scrollRef}>
                <div className="space-y-4">
                  {conversationMessages.length > 0 ? (
                    conversationMessages.map((message: any) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender_id === userId ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg px-4 py-2 ${
                            message.sender_id === userId ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-900"
                          }`}
                        >
                          <p className="text-sm">{message.message_text}</p>
                          <p
                            className={`text-xs mt-1 ${
                              message.sender_id === userId ? "text-teal-100" : "text-slate-500"
                            }`}
                          >
                            {new Date(message.created_at).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-slate-500 py-8">
                      <MessageSquare className="h-12 w-12 mx-auto mb-2 text-slate-300" />
                      <p>No messages yet. Start a conversation!</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>

            <div className="p-4 border-t">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  disabled={isLoading}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={isLoading || !newMessage.trim()}
                  className="bg-teal-600 hover:bg-teal-700"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <CardContent className="flex-1 flex items-center justify-center">
            <div className="text-center text-slate-500">
              <MessageSquare className="h-16 w-16 mx-auto mb-4 text-slate-300" />
              <p className="text-lg font-medium mb-2">Select a doctor to start messaging</p>
              <p className="text-sm">Choose a doctor from the list to begin your conversation</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
