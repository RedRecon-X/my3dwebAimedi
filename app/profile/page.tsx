"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassCard } from "@/components/ui/glass-card"
import { DNAHelix } from "@/components/3d/dna-helix"
import { PulseHeart } from "@/components/3d/pulse-heart"
import { NeuralNetwork } from "@/components/3d/neural-network"
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Heart,
  Activity,
  Droplets,
  Scale,
  Edit3,
  Save,
  Camera
} from "lucide-react"
import { cn } from "@/lib/utils"

interface UserProfile {
  firstName: string
  lastName: string
  email: string
  phone: string
  location: string
  dateOfBirth: string
  bloodType: string
  height: string
  weight: string
  allergies: string[]
  conditions: string[]
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState<UserProfile>({
    firstName: "Alex",
    lastName: "Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    dateOfBirth: "1989-05-15",
    bloodType: "O+",
    height: "5'10\"",
    weight: "165 lbs",
    allergies: ["Penicillin", "Peanuts"],
    conditions: ["Mild Asthma"],
  })

  const handleSave = () => {
    setIsEditing(false)
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">
        {/* Header with 3D Background */}
        <GlassCard className="relative mb-6 overflow-hidden p-0">
          {/* 3D Background */}
          <div className="absolute inset-0 opacity-30">
            <NeuralNetwork className="h-full w-full" />
          </div>
          
          <div className="relative p-6">
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              {/* Avatar */}
              <div className="relative">
                <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-primary/20 text-4xl font-bold text-primary neon-glow">
                  {profile.firstName[0]}{profile.lastName[0]}
                </div>
                <button className="absolute -bottom-2 -right-2 rounded-full bg-primary p-2 text-primary-foreground transition-transform hover:scale-110">
                  <Camera className="h-4 w-4" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold">
                  {profile.firstName} {profile.lastName}
                </h1>
                <p className="text-muted-foreground">{profile.email}</p>
                <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-sm text-primary">
                    Blood Type: {profile.bloodType}
                  </span>
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-sm text-accent">
                    Premium Member
                  </span>
                </div>
              </div>

              {/* Edit Button */}
              <button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2 transition-all",
                  isEditing
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                )}
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4" />
                    Save
                  </>
                ) : (
                  <>
                    <Edit3 className="h-4 w-4" />
                    Edit
                  </>
                )}
              </button>
            </div>
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Personal Information */}
          <div className="lg:col-span-2">
            <GlassCard>
              <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-muted-foreground">First Name</label>
                  <input
                    type="text"
                    value={profile.firstName}
                    onChange={(e) => setProfile(p => ({ ...p, firstName: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-muted-foreground">Last Name</label>
                  <input
                    type="text"
                    value={profile.lastName}
                    onChange={(e) => setProfile(p => ({ ...p, lastName: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" /> Email
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile(p => ({ ...p, email: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" /> Phone
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile(p => ({ ...p, phone: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" /> Location
                  </label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => setProfile(p => ({ ...p, location: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" /> Date of Birth
                  </label>
                  <input
                    type="date"
                    value={profile.dateOfBirth}
                    onChange={(e) => setProfile(p => ({ ...p, dateOfBirth: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
              </div>
            </GlassCard>

            {/* Health Information */}
            <GlassCard className="mt-6">
              <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
                <Heart className="h-5 w-5 text-red-400" />
                Health Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Droplets className="h-4 w-4" /> Blood Type
                  </label>
                  <select
                    value={profile.bloodType}
                    onChange={(e) => setProfile(p => ({ ...p, bloodType: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  >
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Activity className="h-4 w-4" /> Height
                  </label>
                  <input
                    type="text"
                    value={profile.height}
                    onChange={(e) => setProfile(p => ({ ...p, height: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Scale className="h-4 w-4" /> Weight
                  </label>
                  <input
                    type="text"
                    value={profile.weight}
                    onChange={(e) => setProfile(p => ({ ...p, weight: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full rounded-lg bg-secondary/50 px-4 py-3 disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-muted-foreground">Allergies</label>
                  <div className="flex flex-wrap gap-2">
                    {profile.allergies.map((allergy) => (
                      <span
                        key={allergy}
                        className="rounded-lg bg-red-500/10 px-3 py-1 text-sm text-red-400"
                      >
                        {allergy}
                      </span>
                    ))}
                    {isEditing && (
                      <button className="rounded-lg border border-dashed border-border px-3 py-1 text-sm text-muted-foreground hover:border-primary hover:text-primary">
                        + Add
                      </button>
                    )}
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm text-muted-foreground">Medical Conditions</label>
                  <div className="flex flex-wrap gap-2">
                    {profile.conditions.map((condition) => (
                      <span
                        key={condition}
                        className="rounded-lg bg-yellow-500/10 px-3 py-1 text-sm text-yellow-400"
                      >
                        {condition}
                      </span>
                    ))}
                    {isEditing && (
                      <button className="rounded-lg border border-dashed border-border px-3 py-1 text-sm text-muted-foreground hover:border-primary hover:text-primary">
                        + Add
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Sidebar with 3D Visualizations */}
          <div className="space-y-6">
            {/* Heart Animation */}
            <GlassCard className="p-4">
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Heart Monitor</h3>
              <div className="h-40">
                <PulseHeart className="h-full w-full" bpm={72} />
              </div>
              <div className="mt-3 text-center">
                <span className="text-2xl font-bold text-primary">72</span>
                <span className="text-sm text-muted-foreground"> bpm</span>
              </div>
            </GlassCard>

            {/* DNA Visualization */}
            <GlassCard className="p-4">
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">DNA Profile</h3>
              <div className="h-48">
                <DNAHelix className="h-full w-full" />
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Genetic data visualization
              </p>
            </GlassCard>

            {/* Quick Stats */}
            <GlassCard className="p-4">
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Consultations</span>
                  <span className="font-semibold text-primary">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Health Score</span>
                  <span className="font-semibold text-green-400">87%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Prescriptions</span>
                  <span className="font-semibold text-yellow-400">2</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
