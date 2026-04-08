"use client"

import Link from "next/link"
import { GlassCard } from "@/components/ui/glass-card"
import { MessageSquare, Mic, Search, Activity, Pill, Brain, ArrowRight } from "lucide-react"

const actions = [
  {
    title: "AI Health Chat",
    description: "Get instant answers to your health questions from our AI assistant",
    icon: MessageSquare,
    href: "/chat",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    title: "Voice Assistant",
    description: "Speak naturally and get voice-based health guidance",
    icon: Mic,
    href: "/voice",
    gradient: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    title: "Disease Search",
    description: "Search and learn about various diseases and conditions",
    icon: Search,
    href: "/diseases",
    gradient: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    title: "Medicine Info",
    description: "Find detailed information about medications and drugs",
    icon: Pill,
    href: "/medicines",
    gradient: "from-orange-500/20 to-yellow-500/20",
    iconColor: "text-orange-400",
  },
  {
    title: "Health Prediction",
    description: "AI-powered health risk assessment and predictions",
    icon: Activity,
    href: "/prediction",
    gradient: "from-red-500/20 to-rose-500/20",
    iconColor: "text-red-400",
  },
  {
    title: "Symptom Checker",
    description: "Describe your symptoms and get potential diagnoses",
    icon: Brain,
    href: "/chat?mode=symptoms",
    gradient: "from-indigo-500/20 to-violet-500/20",
    iconColor: "text-indigo-400",
  },
]

export function QuickActions() {
  return (
    <div className="mt-8">
      <h2 className="mb-4 text-xl font-semibold">Quick Actions</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {actions.map((action) => (
          <Link key={action.title} href={action.href}>
            <GlassCard className="group h-full cursor-pointer transition-all hover:scale-[1.02]">
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${action.gradient} opacity-0 transition-opacity group-hover:opacity-100`} />
              <div className="relative">
                <div className={`mb-4 inline-flex rounded-xl bg-secondary p-3 ${action.iconColor}`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold">{action.title}</h3>
                <p className="text-sm text-muted-foreground">{action.description}</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  )
}
