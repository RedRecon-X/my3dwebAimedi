"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { Sparkles, Bell } from "lucide-react"

export default function HomePage() {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">
              Welcome back, <span className="gradient-text">Alex</span>
            </h1>
            <div className="animate-float">
              <Sparkles className="h-6 w-6 text-accent" />
            </div>
          </div>
          <p className="mt-2 text-muted-foreground">
            Your personal AI health assistant is ready to help you today.
          </p>
        </div>
        <button className="relative rounded-xl bg-secondary p-3 text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary animate-pulse" />
        </button>
      </div>

      {/* Health Stats */}
      <section>
        <h2 className="mb-4 text-xl font-semibold">Health Overview</h2>
        <StatsCards />
      </section>

      {/* Quick Actions */}
      <QuickActions />

      {/* AI Insight Card */}
      <section className="mt-8">
        <div className="glass-card relative overflow-hidden rounded-2xl p-6 neon-glow">
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative flex items-start gap-4">
            <div className="rounded-xl bg-primary/20 p-3">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 font-semibold">AI Health Insight</h3>
              <p className="text-sm text-muted-foreground">
                Based on your recent health data, your vitals are looking great! Your heart rate has been consistent,
                and your oxygen levels are optimal. Consider maintaining your current exercise routine and staying hydrated.
              </p>
              <button className="mt-4 rounded-lg bg-primary/20 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/30">
                View Full Report
              </button>
            </div>
          </div>
        </div>
      </section>
    </DashboardLayout>
  )
}
