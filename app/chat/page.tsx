"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassCard } from "@/components/ui/glass-card"
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Loader2,
  MessageSquare,
  Heart,
  Brain,
  Stethoscope,
  Pill
} from "lucide-react"
import { cn } from "@/lib/utils"

const quickPrompts = [
  { icon: Heart, text: "What are signs of a healthy heart?", color: "text-red-400" },
  { icon: Brain, text: "How can I improve my mental health?", color: "text-purple-400" },
  { icon: Stethoscope, text: "When should I see a doctor?", color: "text-blue-400" },
  { icon: Pill, text: "Tell me about common vitamins", color: "text-green-400" },
]

export default function ChatPage() {
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const isLoading = status === "streaming" || status === "submitted"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    sendMessage({ text: input })
    setInput("")
  }

  const handleQuickPrompt = (text: string) => {
    if (isLoading) return
    sendMessage({ text })
  }

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-6rem)] flex-col">
        {/* Header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-primary/20 p-3 neon-glow">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">AI Health Chat</h1>
            <p className="text-sm text-muted-foreground">
              Get instant answers to your health questions
            </p>
          </div>
        </div>

        {/* Chat Container */}
        <GlassCard className="flex flex-1 flex-col overflow-hidden p-0">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center">
                <div className="mb-6 rounded-2xl bg-primary/10 p-6 neon-glow animate-float">
                  <Bot className="h-12 w-12 text-primary" />
                </div>
                <h2 className="mb-2 text-xl font-semibold">How can I help you today?</h2>
                <p className="mb-8 text-center text-muted-foreground">
                  Ask me anything about your health, symptoms, or wellness
                </p>
                
                {/* Quick Prompts */}
                <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt.text}
                      onClick={() => handleQuickPrompt(prompt.text)}
                      className="group flex items-center gap-3 rounded-xl bg-secondary/50 p-4 text-left transition-all hover:bg-secondary hover:scale-[1.02]"
                    >
                      <prompt.icon className={cn("h-5 w-5 shrink-0", prompt.color)} />
                      <span className="text-sm">{prompt.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-4",
                      message.role === "user" ? "flex-row-reverse" : ""
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                        message.role === "user"
                          ? "bg-primary/20"
                          : "bg-accent/20"
                      )}
                    >
                      {message.role === "user" ? (
                        <User className="h-5 w-5 text-primary" />
                      ) : (
                        <Bot className="h-5 w-5 text-accent" />
                      )}
                    </div>
                    <div
                      className={cn(
                        "max-w-[80%] rounded-2xl px-4 py-3",
                        message.role === "user"
                          ? "bg-primary/20 text-foreground"
                          : "bg-secondary/50"
                      )}
                    >
                      {message.parts.map((part, index) => {
                        if (part.type === "text") {
                          return (
                            <div key={index} className="prose prose-invert prose-sm max-w-none">
                              <p className="whitespace-pre-wrap leading-relaxed m-0">{part.text}</p>
                            </div>
                          )
                        }
                        return null
                      })}
                    </div>
                  </div>
                ))}
                
                {isLoading && messages[messages.length - 1]?.role === "user" && (
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/20">
                      <Bot className="h-5 w-5 text-accent" />
                    </div>
                    <div className="flex items-center gap-2 rounded-2xl bg-secondary/50 px-4 py-3">
                      <Loader2 className="h-4 w-4 animate-spin text-accent" />
                      <span className="text-sm text-muted-foreground">Thinking...</span>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-border/50 p-4">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me about your health..."
                  disabled={isLoading}
                  className="w-full rounded-xl bg-secondary/50 px-4 py-3 pr-12 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
                <Sparkles className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed neon-glow"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </form>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              MediAI provides general health information. Always consult a healthcare professional for medical advice.
            </p>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  )
}
