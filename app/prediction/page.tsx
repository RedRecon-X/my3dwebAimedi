"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassCard } from "@/components/ui/glass-card"
import { 
  Activity, 
  Heart, 
  Brain, 
  Zap,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Loader2,
  ArrowRight,
  Shield
} from "lucide-react"
import { cn } from "@/lib/utils"

interface HealthMetric {
  id: string
  label: string
  value: number
  unit: string
  min: number
  max: number
  optimal: { min: number; max: number }
}

interface PredictionResult {
  category: string
  risk: "low" | "moderate" | "high"
  score: number
  recommendations: string[]
}

const initialMetrics: HealthMetric[] = [
  { id: "age", label: "Age", value: 35, unit: "years", min: 18, max: 100, optimal: { min: 18, max: 100 } },
  { id: "weight", label: "Weight", value: 70, unit: "kg", min: 40, max: 200, optimal: { min: 50, max: 90 } },
  { id: "height", label: "Height", value: 170, unit: "cm", min: 140, max: 220, optimal: { min: 150, max: 200 } },
  { id: "systolic", label: "Systolic BP", value: 120, unit: "mmHg", min: 80, max: 200, optimal: { min: 90, max: 120 } },
  { id: "diastolic", label: "Diastolic BP", value: 80, unit: "mmHg", min: 50, max: 130, optimal: { min: 60, max: 80 } },
  { id: "heartRate", label: "Heart Rate", value: 72, unit: "bpm", min: 40, max: 160, optimal: { min: 60, max: 100 } },
  { id: "glucose", label: "Blood Glucose", value: 95, unit: "mg/dL", min: 50, max: 300, optimal: { min: 70, max: 100 } },
  { id: "cholesterol", label: "Cholesterol", value: 180, unit: "mg/dL", min: 100, max: 400, optimal: { min: 125, max: 200 } },
]

const lifestyleFactors = [
  { id: "smoking", label: "Smoking", options: ["Never", "Former", "Current"] },
  { id: "alcohol", label: "Alcohol Consumption", options: ["None", "Moderate", "Heavy"] },
  { id: "exercise", label: "Exercise Frequency", options: ["Sedentary", "Light", "Moderate", "Active"] },
  { id: "sleep", label: "Sleep Quality", options: ["Poor", "Fair", "Good", "Excellent"] },
  { id: "stress", label: "Stress Level", options: ["Low", "Moderate", "High", "Severe"] },
  { id: "diet", label: "Diet Quality", options: ["Poor", "Fair", "Good", "Excellent"] },
]

export default function PredictionPage() {
  const [metrics, setMetrics] = useState<HealthMetric[]>(initialMetrics)
  const [lifestyle, setLifestyle] = useState<Record<string, string>>({
    smoking: "Never",
    alcohol: "Moderate",
    exercise: "Moderate",
    sleep: "Good",
    stress: "Moderate",
    diet: "Good",
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<PredictionResult[] | null>(null)

  const updateMetric = (id: string, value: number) => {
    setMetrics(prev => prev.map(m => m.id === id ? { ...m, value } : m))
  }

  const isInOptimalRange = (metric: HealthMetric) => {
    return metric.value >= metric.optimal.min && metric.value <= metric.optimal.max
  }

  const runPrediction = async () => {
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Calculate mock predictions based on inputs
    const bmi = metrics.find(m => m.id === "weight")!.value / 
                Math.pow(metrics.find(m => m.id === "height")!.value / 100, 2)
    
    const cardiovascularRisk = calculateRisk([
      metrics.find(m => m.id === "systolic")!.value > 130,
      metrics.find(m => m.id === "cholesterol")!.value > 200,
      lifestyle.smoking === "Current",
      lifestyle.exercise === "Sedentary",
    ])

    const diabetesRisk = calculateRisk([
      metrics.find(m => m.id === "glucose")!.value > 100,
      bmi > 30,
      lifestyle.exercise === "Sedentary",
      lifestyle.diet === "Poor",
    ])

    const mentalHealthRisk = calculateRisk([
      lifestyle.stress === "High" || lifestyle.stress === "Severe",
      lifestyle.sleep === "Poor",
      lifestyle.exercise === "Sedentary",
    ])

    setResults([
      {
        category: "Cardiovascular Health",
        risk: cardiovascularRisk.level,
        score: cardiovascularRisk.score,
        recommendations: getCardioRecommendations(cardiovascularRisk.level),
      },
      {
        category: "Diabetes Risk",
        risk: diabetesRisk.level,
        score: diabetesRisk.score,
        recommendations: getDiabetesRecommendations(diabetesRisk.level),
      },
      {
        category: "Mental Wellness",
        risk: mentalHealthRisk.level,
        score: mentalHealthRisk.score,
        recommendations: getMentalHealthRecommendations(mentalHealthRisk.level),
      },
    ])

    setIsAnalyzing(false)
  }

  const calculateRisk = (factors: boolean[]): { level: "low" | "moderate" | "high"; score: number } => {
    const positiveFactors = factors.filter(Boolean).length
    const percentage = (positiveFactors / factors.length) * 100
    
    if (percentage < 25) return { level: "low", score: 85 + Math.random() * 10 }
    if (percentage < 50) return { level: "moderate", score: 60 + Math.random() * 20 }
    return { level: "high", score: 30 + Math.random() * 25 }
  }

  const getCardioRecommendations = (risk: string): string[] => {
    if (risk === "low") return ["Maintain current healthy lifestyle", "Continue regular exercise", "Annual heart health checkups"]
    if (risk === "moderate") return ["Increase cardiovascular exercise", "Reduce sodium intake", "Monitor blood pressure regularly", "Consider consulting a cardiologist"]
    return ["Immediate lifestyle changes recommended", "Consult a cardiologist soon", "Daily blood pressure monitoring", "Consider medication if prescribed"]
  }

  const getDiabetesRecommendations = (risk: string): string[] => {
    if (risk === "low") return ["Maintain balanced diet", "Regular physical activity", "Annual glucose screening"]
    if (risk === "moderate") return ["Reduce sugar and refined carbs", "Increase fiber intake", "Regular glucose monitoring", "Weight management focus"]
    return ["Consult an endocrinologist", "Strict dietary modifications", "Daily glucose monitoring", "Consider prediabetes management program"]
  }

  const getMentalHealthRecommendations = (risk: string): string[] => {
    if (risk === "low") return ["Continue stress management practices", "Maintain sleep routine", "Regular social activities"]
    if (risk === "moderate") return ["Practice daily mindfulness", "Improve sleep hygiene", "Consider counseling support", "Increase physical activity"]
    return ["Seek professional mental health support", "Immediate stress intervention needed", "Establish regular sleep schedule", "Consider therapy or counseling"]
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-green-400"
      case "moderate": return "text-yellow-400"
      case "high": return "text-red-400"
      default: return "text-muted-foreground"
    }
  }

  const getRiskBgColor = (risk: string) => {
    switch (risk) {
      case "low": return "bg-green-400/20"
      case "moderate": return "bg-yellow-400/20"
      case "high": return "bg-red-400/20"
      default: return "bg-muted"
    }
  }

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-6rem)] flex-col">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-red-500/20 p-3 neon-glow">
            <Activity className="h-6 w-6 text-red-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Health Prediction</h1>
            <p className="text-sm text-muted-foreground">
              AI-powered health risk assessment and personalized recommendations
            </p>
          </div>
        </div>

        <div className="grid flex-1 gap-6 overflow-hidden lg:grid-cols-2">
          {/* Input Panel */}
          <div className="flex flex-col gap-6 overflow-y-auto">
            {/* Health Metrics */}
            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">Health Metrics</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {metrics.map((metric) => (
                  <div key={metric.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">{metric.label}</label>
                      <span className={cn(
                        "text-sm font-medium",
                        isInOptimalRange(metric) ? "text-green-400" : "text-yellow-400"
                      )}>
                        {metric.value} {metric.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={metric.min}
                      max={metric.max}
                      value={metric.value}
                      onChange={(e) => updateMetric(metric.id, Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{metric.min}</span>
                      <span className="text-green-400/60">
                        Optimal: {metric.optimal.min}-{metric.optimal.max}
                      </span>
                      <span>{metric.max}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Lifestyle Factors */}
            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                <h2 className="font-semibold">Lifestyle Factors</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {lifestyleFactors.map((factor) => (
                  <div key={factor.id} className="space-y-2">
                    <label className="text-sm font-medium">{factor.label}</label>
                    <select
                      value={lifestyle[factor.id]}
                      onChange={(e) => setLifestyle(prev => ({ ...prev, [factor.id]: e.target.value }))}
                      className="w-full rounded-lg bg-secondary/50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      {factor.options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Run Analysis Button */}
            <button
              onClick={runPrediction}
              disabled={isAnalyzing}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary py-4 font-semibold text-primary-foreground transition-all hover:bg-primary/80 disabled:opacity-50 neon-glow"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Analyzing your health data...</span>
                </>
              ) : (
                <>
                  <Brain className="h-5 w-5" />
                  <span>Run AI Health Analysis</span>
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </div>

          {/* Results Panel */}
          <GlassCard className="flex flex-col overflow-hidden">
            {results ? (
              <div className="flex-1 overflow-y-auto">
                <div className="mb-6 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <h2 className="font-semibold">Analysis Results</h2>
                </div>

                <div className="space-y-6">
                  {results.map((result) => (
                    <div key={result.category} className="rounded-xl bg-secondary/30 p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold">{result.category}</h3>
                        <span className={cn(
                          "rounded-full px-3 py-1 text-sm font-medium capitalize",
                          getRiskBgColor(result.risk),
                          getRiskColor(result.risk)
                        )}>
                          {result.risk} risk
                        </span>
                      </div>

                      {/* Score Bar */}
                      <div className="mb-4">
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Health Score</span>
                          <span className={cn("font-medium", getRiskColor(result.risk))}>
                            {result.score.toFixed(0)}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-secondary">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-500",
                              result.risk === "low" ? "bg-green-400" :
                              result.risk === "moderate" ? "bg-yellow-400" : "bg-red-400"
                            )}
                            style={{ width: `${result.score}%` }}
                          />
                        </div>
                      </div>

                      {/* Recommendations */}
                      <div>
                        <p className="mb-2 text-sm font-medium">Recommendations:</p>
                        <ul className="space-y-2">
                          {result.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                              {result.risk === "low" ? (
                                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                              ) : result.risk === "moderate" ? (
                                <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
                              ) : (
                                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                              )}
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Overall Summary */}
                <div className="mt-6 rounded-xl bg-primary/10 p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-primary/20 p-2">
                      <TrendingDown className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Overall Assessment</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Based on your health metrics and lifestyle factors, our AI has identified key areas 
                        for improvement. Follow the personalized recommendations above to reduce your health risks 
                        and improve your overall wellness.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  This assessment is for informational purposes only. Consult healthcare professionals for medical advice.
                </p>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="mb-6 rounded-2xl bg-primary/10 p-6 animate-float">
                  <Brain className="h-12 w-12 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Ready to Analyze</h3>
                <p className="mb-4 max-w-sm text-muted-foreground">
                  Enter your health metrics and lifestyle information, then click 
                  &quot;Run AI Health Analysis&quot; to get personalized predictions and recommendations.
                </p>
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Shield className="h-4 w-4" />
                  <span>Your data is processed securely and privately</span>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  )
}
