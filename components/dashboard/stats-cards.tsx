"use client"

import { GlassCard } from "@/components/ui/glass-card"
import { Heart, Activity, Thermometer, Droplets } from "lucide-react"

const stats = [
  {
    label: "Heart Rate",
    value: "72",
    unit: "bpm",
    icon: Heart,
    trend: "+2%",
    trendUp: true,
    color: "text-red-400",
    glowColor: "blue" as const,
  },
  {
    label: "Blood Pressure",
    value: "120/80",
    unit: "mmHg",
    icon: Activity,
    trend: "Normal",
    trendUp: true,
    color: "text-green-400",
    glowColor: "cyan" as const,
  },
  {
    label: "Temperature",
    value: "98.6",
    unit: "°F",
    icon: Thermometer,
    trend: "Normal",
    trendUp: true,
    color: "text-orange-400",
    glowColor: "purple" as const,
  },
  {
    label: "Oxygen Level",
    value: "98",
    unit: "%",
    icon: Droplets,
    trend: "+1%",
    trendUp: true,
    color: "text-blue-400",
    glowColor: "blue" as const,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <GlassCard key={stat.label} glowColor={stat.glowColor} className="relative overflow-hidden">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 blur-2xl" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-bold">{stat.value}</span>
                <span className="text-sm text-muted-foreground">{stat.unit}</span>
              </div>
              <span className={`mt-1 inline-flex items-center text-xs ${stat.trendUp ? "text-green-400" : "text-red-400"}`}>
                {stat.trend}
              </span>
            </div>
            <div className={`rounded-xl bg-secondary p-3 ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  )
}
