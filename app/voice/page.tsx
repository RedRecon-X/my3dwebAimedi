"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassCard } from "@/components/ui/glass-card"
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Loader2,
  Sparkles,
  AlertCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export default function VoicePage() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      synthRef.current = window.speechSynthesis
    }
  }, [])

  const speak = useCallback((text: string) => {
    if (!synthRef.current || isMuted) return

    synthRef.current.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1
    utterance.pitch = 1
    utterance.volume = 1
    
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    
    synthRef.current.speak(utterance)
  }, [isMuted])

  const processVoiceInput = useCallback(async (text: string) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text
    }
    setMessages(prev => [...prev, userMessage])
    setIsProcessing(true)
    setError(null)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            ...messages.map(m => ({
              role: m.role,
              parts: [{ type: "text", text: m.content }]
            })),
            {
              role: "user",
              parts: [{ type: "text", text }]
            }
          ]
        })
      })

      if (!response.ok) throw new Error("Failed to get response")

      const reader = response.body?.getReader()
      if (!reader) throw new Error("No response body")

      const decoder = new TextDecoder()
      let fullResponse = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split("\n")
        
        for (const line of lines) {
          if (line.startsWith("data:")) {
            const data = line.slice(5).trim()
            if (data === "[DONE]") continue
            try {
              const parsed = JSON.parse(data)
              if (parsed.type === "text-delta" && parsed.delta) {
                fullResponse += parsed.delta
              }
            } catch {
              // Skip invalid JSON
            }
          }
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: fullResponse
      }
      setMessages(prev => [...prev, assistantMessage])
      speak(fullResponse)

    } catch {
      setError("Failed to process your request. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }, [messages, speak])

  const startListening = useCallback(() => {
    setError(null)
    
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      setError("Speech recognition is not supported in your browser. Please use Chrome or Edge.")
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    recognitionRef.current = new SpeechRecognition()
    
    recognitionRef.current.continuous = false
    recognitionRef.current.interimResults = true
    recognitionRef.current.lang = "en-US"

    recognitionRef.current.onstart = () => {
      setIsListening(true)
      setTranscript("")
    }

    recognitionRef.current.onresult = (event) => {
      const current = event.resultIndex
      const result = event.results[current]
      const text = result[0].transcript

      setTranscript(text)

      if (result.isFinal) {
        processVoiceInput(text)
      }
    }

    recognitionRef.current.onerror = (event) => {
      console.error("Speech recognition error:", event.error)
      if (event.error === "not-allowed") {
        setError("Microphone access denied. Please allow microphone access.")
      } else if (event.error !== "no-speech") {
        setError("An error occurred. Please try again.")
      }
      setIsListening(false)
    }

    recognitionRef.current.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current.start()
  }, [processVoiceInput])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  const toggleMute = () => {
    if (isSpeaking && synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
    setIsMuted(!isMuted)
  }

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-6rem)] flex-col">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-primary/20 p-3 neon-glow">
            <Mic className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Voice Assistant</h1>
            <p className="text-sm text-muted-foreground">
              Speak naturally and get voice-based health guidance
            </p>
          </div>
        </div>

        <div className="grid flex-1 gap-6 lg:grid-cols-2">
          {/* Voice Control Panel */}
          <GlassCard className="flex flex-col items-center justify-center">
            <div className="relative mb-8">
              {/* Animated rings */}
              <div className={cn(
                "absolute inset-0 rounded-full transition-all duration-500",
                isListening && "animate-ping bg-primary/20"
              )} />
              <div className={cn(
                "absolute -inset-4 rounded-full transition-all duration-500",
                isListening && "animate-pulse bg-primary/10"
              )} />
              <div className={cn(
                "absolute -inset-8 rounded-full transition-all duration-500",
                isListening && "animate-pulse bg-primary/5 delay-75"
              )} />
              
              {/* Main button */}
              <button
                onClick={isListening ? stopListening : startListening}
                disabled={isProcessing}
                className={cn(
                  "relative flex h-32 w-32 items-center justify-center rounded-full transition-all duration-300",
                  isListening 
                    ? "bg-red-500/20 neon-glow" 
                    : "bg-primary/20 hover:bg-primary/30",
                  isProcessing && "opacity-50 cursor-not-allowed"
                )}
              >
                {isProcessing ? (
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                ) : isListening ? (
                  <MicOff className="h-12 w-12 text-red-400" />
                ) : (
                  <Mic className="h-12 w-12 text-primary" />
                )}
              </button>
            </div>

            <p className={cn(
              "mb-4 text-center text-lg font-medium transition-colors",
              isListening ? "text-primary" : "text-muted-foreground"
            )}>
              {isProcessing 
                ? "Processing..." 
                : isListening 
                  ? "Listening..." 
                  : "Tap to speak"}
            </p>

            {/* Voice wave visualization */}
            {isListening && (
              <div className="flex h-8 items-end gap-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="voice-bar w-2 rounded-full bg-primary"
                    style={{ height: "100%" }}
                  />
                ))}
              </div>
            )}

            {/* Transcript */}
            {transcript && (
              <div className="mt-6 w-full max-w-md">
                <p className="text-center text-sm text-muted-foreground">
                  {transcript}
                </p>
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="mt-6 flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-2 text-destructive">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Mute control */}
            <button
              onClick={toggleMute}
              className={cn(
                "mt-6 flex items-center gap-2 rounded-lg px-4 py-2 transition-colors",
                isMuted 
                  ? "bg-muted text-muted-foreground" 
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              )}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  <span className="text-sm">Unmute responses</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  <span className="text-sm">Mute responses</span>
                </>
              )}
            </button>
          </GlassCard>

          {/* Conversation History */}
          <GlassCard className="flex flex-col">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <h2 className="font-semibold">Conversation</h2>
            </div>

            <div className="flex-1 overflow-y-auto">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 rounded-xl bg-secondary p-4">
                    <Mic className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    Start speaking to see your conversation here
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "rounded-xl p-4",
                        message.role === "user"
                          ? "bg-primary/10 ml-8"
                          : "bg-secondary/50 mr-8"
                      )}
                    >
                      <p className="mb-1 text-xs font-medium text-muted-foreground">
                        {message.role === "user" ? "You" : "MediAI"}
                      </p>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                  ))}

                  {isSpeaking && (
                    <div className="flex items-center gap-2 text-sm text-accent">
                      <Volume2 className="h-4 w-4 animate-pulse" />
                      <span>Speaking...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  )
}
