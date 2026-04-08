"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassCard } from "@/components/ui/glass-card"
import { 
  Pill, 
  Search, 
  AlertCircle, 
  Clock,
  ChevronRight,
  Shield,
  Droplets,
  Tablets,
  Syringe,
  Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"

const medicineTypes = [
  { id: "tablets", name: "Tablets", icon: Tablets, color: "text-blue-400", count: 156 },
  { id: "capsules", name: "Capsules", icon: Pill, color: "text-purple-400", count: 89 },
  { id: "liquids", name: "Liquids", icon: Droplets, color: "text-cyan-400", count: 45 },
  { id: "injections", name: "Injections", icon: Syringe, color: "text-red-400", count: 32 },
]

const mockMedicines = [
  {
    id: "1",
    name: "Ibuprofen",
    genericName: "Ibuprofen",
    type: "Tablet",
    category: "NSAID / Pain Relief",
    dosage: "200mg - 400mg",
    frequency: "Every 4-6 hours as needed",
    description: "A nonsteroidal anti-inflammatory drug (NSAID) used to treat pain, fever, and inflammation.",
    uses: ["Pain relief", "Fever reduction", "Inflammation", "Headaches", "Menstrual cramps"],
    sideEffects: ["Stomach upset", "Nausea", "Dizziness", "Heartburn"],
    warnings: ["Do not use with other NSAIDs", "Avoid if you have stomach ulcers", "Not recommended during pregnancy"],
    interactions: ["Blood thinners", "Aspirin", "ACE inhibitors", "Lithium"],
  },
  {
    id: "2",
    name: "Metformin",
    genericName: "Metformin Hydrochloride",
    type: "Tablet",
    category: "Antidiabetic",
    dosage: "500mg - 2000mg daily",
    frequency: "1-2 times daily with meals",
    description: "An oral diabetes medicine that helps control blood sugar levels in type 2 diabetes.",
    uses: ["Type 2 diabetes", "Blood sugar control", "PCOS treatment"],
    sideEffects: ["Nausea", "Diarrhea", "Stomach pain", "Metallic taste"],
    warnings: ["Monitor kidney function", "Risk of lactic acidosis", "Stop before surgery"],
    interactions: ["Contrast dyes", "Alcohol", "Other diabetes medications"],
  },
  {
    id: "3",
    name: "Lisinopril",
    genericName: "Lisinopril",
    type: "Tablet",
    category: "ACE Inhibitor",
    dosage: "5mg - 40mg",
    frequency: "Once daily",
    description: "An ACE inhibitor used to treat high blood pressure and heart failure.",
    uses: ["High blood pressure", "Heart failure", "Post-heart attack", "Kidney protection in diabetes"],
    sideEffects: ["Dry cough", "Dizziness", "Headache", "Fatigue"],
    warnings: ["Not for use in pregnancy", "Monitor potassium levels", "Risk of angioedema"],
    interactions: ["Potassium supplements", "NSAIDs", "Lithium", "Diuretics"],
  },
  {
    id: "4",
    name: "Omeprazole",
    genericName: "Omeprazole",
    type: "Capsule",
    category: "Proton Pump Inhibitor",
    dosage: "20mg - 40mg",
    frequency: "Once daily before breakfast",
    description: "A proton pump inhibitor that reduces stomach acid production.",
    uses: ["GERD", "Stomach ulcers", "Acid reflux", "H. pylori treatment"],
    sideEffects: ["Headache", "Nausea", "Diarrhea", "Abdominal pain"],
    warnings: ["Long-term use may affect bone health", "Risk of C. diff infection", "Vitamin B12 deficiency"],
    interactions: ["Clopidogrel", "Methotrexate", "HIV medications"],
  },
  {
    id: "5",
    name: "Amoxicillin",
    genericName: "Amoxicillin Trihydrate",
    type: "Capsule",
    category: "Antibiotic",
    dosage: "250mg - 500mg",
    frequency: "Every 8 hours",
    description: "A penicillin-type antibiotic used to treat various bacterial infections.",
    uses: ["Respiratory infections", "Ear infections", "Skin infections", "Urinary tract infections"],
    sideEffects: ["Diarrhea", "Nausea", "Rash", "Allergic reactions"],
    warnings: ["Not for penicillin-allergic patients", "Complete full course", "May reduce effectiveness of birth control"],
    interactions: ["Methotrexate", "Blood thinners", "Probenecid"],
  },
]

export default function MedicinesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMedicine, setSelectedMedicine] = useState<typeof mockMedicines[0] | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  const filteredMedicines = mockMedicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    medicine.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    medicine.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setTimeout(() => setIsSearching(false), 500)
  }

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-6rem)] flex-col">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-orange-500/20 p-3">
            <Pill className="h-6 w-6 text-orange-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Medicine Information</h1>
            <p className="text-sm text-muted-foreground">
              Find detailed information about medications and drugs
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
              placeholder="Search for medicines by name, generic name, or category..."
              className="w-full rounded-xl bg-secondary/50 py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            {isSearching && (
              <Loader2 className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-primary" />
            )}
          </div>
        </form>

        {/* Categories */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {medicineTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSearchQuery(type.name)}
              className="group flex items-center gap-3 rounded-xl bg-secondary/30 p-4 transition-all hover:bg-secondary/50"
            >
              <type.icon className={cn("h-5 w-5", type.color)} />
              <div className="text-left">
                <p className="text-sm font-medium">{type.name}</p>
                <p className="text-xs text-muted-foreground">{type.count} medicines</p>
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid flex-1 gap-6 overflow-hidden lg:grid-cols-2">
          {/* Medicine List */}
          <GlassCard className="flex flex-col overflow-hidden p-0">
            <div className="border-b border-border/50 p-4">
              <h2 className="font-semibold">
                {searchQuery ? `Results for "${searchQuery}"` : "Common Medications"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {filteredMedicines.length} medicines found
              </p>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {filteredMedicines.map((medicine) => (
                  <button
                    key={medicine.id}
                    onClick={() => setSelectedMedicine(medicine)}
                    className={cn(
                      "w-full rounded-xl p-4 text-left transition-all",
                      selectedMedicine?.id === medicine.id
                        ? "bg-primary/20 ring-1 ring-primary/50"
                        : "bg-secondary/30 hover:bg-secondary/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{medicine.name}</h3>
                        <p className="text-sm text-muted-foreground">{medicine.genericName}</p>
                        <p className="mt-1 text-xs text-primary">{medicine.category}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-secondary px-2 py-1 text-xs">
                          {medicine.type}
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Medicine Details */}
          <GlassCard className="flex flex-col overflow-hidden">
            {selectedMedicine ? (
              <div className="flex-1 overflow-y-auto">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">{selectedMedicine.name}</h2>
                  <p className="text-muted-foreground">{selectedMedicine.genericName}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="rounded-full bg-primary/20 px-3 py-1 text-sm text-primary">
                      {selectedMedicine.type}
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-sm">
                      {selectedMedicine.category}
                    </span>
                  </div>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {selectedMedicine.description}
                </p>

                {/* Dosage Info */}
                <div className="mb-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-secondary/30 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Pill className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Dosage</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedMedicine.dosage}</p>
                  </div>
                  <div className="rounded-xl bg-secondary/30 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Frequency</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedMedicine.frequency}</p>
                  </div>
                </div>

                {/* Uses */}
                <div className="mb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-green-400" />
                    <h3 className="font-semibold">Uses</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedMedicine.uses.map((use) => (
                      <span
                        key={use}
                        className="rounded-lg bg-green-500/10 px-3 py-1 text-sm text-green-400"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Side Effects */}
                <div className="mb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-yellow-400" />
                    <h3 className="font-semibold">Side Effects</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedMedicine.sideEffects.map((effect) => (
                      <span
                        key={effect}
                        className="rounded-lg bg-yellow-500/10 px-3 py-1 text-sm text-yellow-400"
                      >
                        {effect}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Warnings */}
                <div className="mb-6 rounded-xl bg-red-500/10 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-400" />
                    <h3 className="font-semibold text-red-400">Warnings</h3>
                  </div>
                  <ul className="space-y-1">
                    {selectedMedicine.warnings.map((warning) => (
                      <li key={warning} className="text-sm text-red-400/80">
                        - {warning}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Drug Interactions */}
                <div className="mb-6">
                  <h3 className="mb-3 font-semibold">Drug Interactions</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedMedicine.interactions.map((interaction) => (
                      <span
                        key={interaction}
                        className="rounded-lg bg-secondary px-3 py-1 text-sm"
                      >
                        {interaction}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-primary/10 p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Important:</strong> Always follow your 
                    doctor&apos;s instructions and read the medication guide before taking any medicine.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="mb-4 rounded-xl bg-secondary p-4">
                  <Pill className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="mb-2 font-semibold">Select a medication</h3>
                <p className="text-sm text-muted-foreground">
                  Click on a medicine from the list to view detailed information
                </p>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  )
}
