"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassCard } from "@/components/ui/glass-card"
import { 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  ChevronRight,
  Heart,
  Brain,
  Bone,
  Eye,
  Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"

const diseaseCategories = [
  { id: "cardiovascular", name: "Cardiovascular", icon: Heart, color: "text-red-400", count: 45 },
  { id: "neurological", name: "Neurological", icon: Brain, color: "text-purple-400", count: 32 },
  { id: "musculoskeletal", name: "Musculoskeletal", icon: Bone, color: "text-orange-400", count: 28 },
  { id: "ophthalmology", name: "Ophthalmology", icon: Eye, color: "text-blue-400", count: 18 },
]

const mockDiseases = [
  {
    id: "1",
    name: "Hypertension",
    category: "Cardiovascular",
    severity: "moderate",
    description: "A chronic medical condition where blood pressure in the arteries is persistently elevated.",
    symptoms: ["Headaches", "Shortness of breath", "Nosebleeds", "Dizziness"],
    treatments: ["Lifestyle changes", "ACE inhibitors", "Beta-blockers", "Diuretics"],
  },
  {
    id: "2",
    name: "Type 2 Diabetes",
    category: "Metabolic",
    severity: "moderate",
    description: "A metabolic disorder characterized by high blood sugar levels due to insulin resistance.",
    symptoms: ["Increased thirst", "Frequent urination", "Fatigue", "Blurred vision"],
    treatments: ["Diet modification", "Metformin", "Insulin therapy", "Exercise"],
  },
  {
    id: "3",
    name: "Migraine",
    category: "Neurological",
    severity: "mild",
    description: "A neurological condition causing intense, debilitating headaches often with sensory disturbances.",
    symptoms: ["Throbbing headache", "Nausea", "Light sensitivity", "Visual aura"],
    treatments: ["Triptans", "Pain relievers", "Preventive medications", "Lifestyle management"],
  },
  {
    id: "4",
    name: "Coronary Artery Disease",
    category: "Cardiovascular",
    severity: "severe",
    description: "A condition where plaque builds up in the coronary arteries, reducing blood flow to the heart.",
    symptoms: ["Chest pain (angina)", "Shortness of breath", "Fatigue", "Heart palpitations"],
    treatments: ["Statins", "Angioplasty", "Bypass surgery", "Lifestyle changes"],
  },
  {
    id: "5",
    name: "Osteoarthritis",
    category: "Musculoskeletal",
    severity: "moderate",
    description: "A degenerative joint disease causing cartilage breakdown and joint pain.",
    symptoms: ["Joint pain", "Stiffness", "Swelling", "Reduced flexibility"],
    treatments: ["Physical therapy", "NSAIDs", "Joint injections", "Surgery in severe cases"],
  },
]

export default function DiseasesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDisease, setSelectedDisease] = useState<typeof mockDiseases[0] | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  const filteredDiseases = mockDiseases.filter(disease =>
    disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    disease.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setTimeout(() => setIsSearching(false), 500)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "mild": return "text-green-400 bg-green-400/10"
      case "moderate": return "text-yellow-400 bg-yellow-400/10"
      case "severe": return "text-red-400 bg-red-400/10"
      default: return "text-muted-foreground bg-muted"
    }
  }

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-6rem)] flex-col">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-green-500/20 p-3">
            <Search className="h-6 w-6 text-green-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Disease Search</h1>
            <p className="text-sm text-muted-foreground">
              Search and learn about various diseases and conditions
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for diseases, conditions, or symptoms..."
              className="w-full rounded-xl bg-secondary/50 py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            {isSearching && (
              <Loader2 className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-primary" />
            )}
          </div>
        </form>

        {/* Categories */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {diseaseCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSearchQuery(category.name)}
              className="group flex items-center gap-3 rounded-xl bg-secondary/30 p-4 transition-all hover:bg-secondary/50"
            >
              <category.icon className={cn("h-5 w-5", category.color)} />
              <div className="text-left">
                <p className="text-sm font-medium">{category.name}</p>
                <p className="text-xs text-muted-foreground">{category.count} conditions</p>
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid flex-1 gap-6 overflow-hidden lg:grid-cols-2">
          {/* Disease List */}
          <GlassCard className="flex flex-col overflow-hidden p-0">
            <div className="border-b border-border/50 p-4">
              <h2 className="font-semibold">
                {searchQuery ? `Results for "${searchQuery}"` : "Common Conditions"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {filteredDiseases.length} diseases found
              </p>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {filteredDiseases.map((disease) => (
                  <button
                    key={disease.id}
                    onClick={() => setSelectedDisease(disease)}
                    className={cn(
                      "w-full rounded-xl p-4 text-left transition-all",
                      selectedDisease?.id === disease.id
                        ? "bg-primary/20 ring-1 ring-primary/50"
                        : "bg-secondary/30 hover:bg-secondary/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{disease.name}</h3>
                        <p className="text-sm text-muted-foreground">{disease.category}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "rounded-full px-2 py-1 text-xs font-medium capitalize",
                          getSeverityColor(disease.severity)
                        )}>
                          {disease.severity}
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Disease Details */}
          <GlassCard className="flex flex-col overflow-hidden">
            {selectedDisease ? (
              <div className="flex-1 overflow-y-auto">
                <div className="mb-6">
                  <div className="mb-2 flex items-center gap-3">
                    <h2 className="text-2xl font-bold">{selectedDisease.name}</h2>
                    <span className={cn(
                      "rounded-full px-3 py-1 text-sm font-medium capitalize",
                      getSeverityColor(selectedDisease.severity)
                    )}>
                      {selectedDisease.severity}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedDisease.category}</p>
                </div>

                <div className="mb-6">
                  <div className="mb-2 flex items-center gap-2">
                    <Info className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold">Overview</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selectedDisease.description}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-400" />
                    <h3 className="font-semibold">Symptoms</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedDisease.symptoms.map((symptom) => (
                      <span
                        key={symptom}
                        className="rounded-lg bg-yellow-500/10 px-3 py-1 text-sm text-yellow-400"
                      >
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <h3 className="font-semibold">Treatment Options</h3>
                  </div>
                  <div className="space-y-2">
                    {selectedDisease.treatments.map((treatment) => (
                      <div
                        key={treatment}
                        className="flex items-center gap-3 rounded-lg bg-green-500/10 px-4 py-2"
                      >
                        <div className="h-2 w-2 rounded-full bg-green-400" />
                        <span className="text-sm">{treatment}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-primary/10 p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Disclaimer:</strong> This information is for educational purposes only. 
                    Always consult a healthcare professional for proper diagnosis and treatment.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="mb-4 rounded-xl bg-secondary p-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="mb-2 font-semibold">Select a condition</h3>
                <p className="text-sm text-muted-foreground">
                  Click on a disease from the list to view detailed information
                </p>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  )
}
