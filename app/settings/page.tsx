"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassCard } from "@/components/ui/glass-card"
import { 
  Settings, 
  Bell, 
  Lock, 
  Palette, 
  Globe, 
  Volume2,
  Save,
  Moon,
  Sun,
  Smartphone
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SettingToggle {
  id: string
  label: string
  description: string
  enabled: boolean
}

export default function SettingsPage() {
  const [notifications, setNotifications] = useState<SettingToggle[]>([
    { id: "health-alerts", label: "Health Alerts", description: "Get notified about important health updates", enabled: true },
    { id: "medication-reminders", label: "Medication Reminders", description: "Receive reminders to take your medications", enabled: true },
    { id: "weekly-reports", label: "Weekly Health Reports", description: "Get a summary of your health data weekly", enabled: false },
    { id: "ai-insights", label: "AI Insights", description: "Receive AI-generated health recommendations", enabled: true },
  ])

  const [privacy, setPrivacy] = useState<SettingToggle[]>([
    { id: "data-collection", label: "Data Collection", description: "Allow anonymous data collection for improvements", enabled: false },
    { id: "share-with-doctors", label: "Share with Healthcare Providers", description: "Allow sharing data with connected doctors", enabled: true },
    { id: "two-factor", label: "Two-Factor Authentication", description: "Add an extra layer of security", enabled: false },
  ])

  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark")
  const [language, setLanguage] = useState("en")
  const [voiceSpeed, setVoiceSpeed] = useState(1)

  const toggleSetting = (
    settings: SettingToggle[],
    setSettings: React.Dispatch<React.SetStateAction<SettingToggle[]>>,
    id: string
  ) => {
    setSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s))
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-primary/20 p-3 neon-glow">
            <Settings className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-sm text-muted-foreground">
              Manage your preferences and account settings
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <GlassCard>
            <div className="mb-6 flex items-center gap-3">
              <Bell className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Notifications</h2>
            </div>
            <div className="space-y-4">
              {notifications.map((setting) => (
                <div
                  key={setting.id}
                  className="flex items-center justify-between rounded-xl bg-secondary/30 p-4"
                >
                  <div>
                    <h3 className="font-medium">{setting.label}</h3>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                  <button
                    onClick={() => toggleSetting(notifications, setNotifications, setting.id)}
                    className={cn(
                      "relative h-6 w-11 rounded-full transition-colors",
                      setting.enabled ? "bg-primary" : "bg-secondary"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1 h-4 w-4 rounded-full bg-white transition-transform",
                        setting.enabled ? "left-6" : "left-1"
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Privacy & Security */}
          <GlassCard>
            <div className="mb-6 flex items-center gap-3">
              <Lock className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Privacy & Security</h2>
            </div>
            <div className="space-y-4">
              {privacy.map((setting) => (
                <div
                  key={setting.id}
                  className="flex items-center justify-between rounded-xl bg-secondary/30 p-4"
                >
                  <div>
                    <h3 className="font-medium">{setting.label}</h3>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                  <button
                    onClick={() => toggleSetting(privacy, setPrivacy, setting.id)}
                    className={cn(
                      "relative h-6 w-11 rounded-full transition-colors",
                      setting.enabled ? "bg-primary" : "bg-secondary"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1 h-4 w-4 rounded-full bg-white transition-transform",
                        setting.enabled ? "left-6" : "left-1"
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Appearance */}
          <GlassCard>
            <div className="mb-6 flex items-center gap-3">
              <Palette className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Appearance</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="mb-3 font-medium">Theme</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "dark", label: "Dark", icon: Moon },
                    { id: "light", label: "Light", icon: Sun },
                    { id: "system", label: "System", icon: Smartphone },
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setTheme(option.id as "dark" | "light" | "system")}
                      className={cn(
                        "flex items-center gap-3 rounded-xl p-4 transition-all",
                        theme === option.id
                          ? "bg-primary/20 ring-2 ring-primary"
                          : "bg-secondary/30 hover:bg-secondary/50"
                      )}
                    >
                      <option.icon className="h-5 w-5" />
                      <span className="font-medium">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Language & Voice */}
          <GlassCard>
            <div className="mb-6 flex items-center gap-3">
              <Globe className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Language & Voice</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="mb-3 font-medium">Language</h3>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-xl bg-secondary/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                  <option value="ja">Japanese</option>
                </select>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Volume2 className="h-4 w-4" />
                  <h3 className="font-medium">Voice Speed</h3>
                  <span className="ml-auto text-sm text-muted-foreground">{voiceSpeed}x</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.1}
                  value={voiceSpeed}
                  onChange={(e) => setVoiceSpeed(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>Slower</span>
                  <span>Faster</span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Save Button */}
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 font-semibold text-primary-foreground transition-all hover:bg-primary/80 neon-glow">
            <Save className="h-5 w-5" />
            Save Changes
          </button>
        </div>
      </div>
    </DashboardLayout>
  )
}
