"use client"

import { useState, useRef, type ReactNode, type MouseEvent } from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: ReactNode
  className?: string
  glowColor?: "blue" | "cyan" | "purple"
  hover3D?: boolean
}

export function GlassCard({ 
  children, 
  className, 
  glowColor = "blue",
  hover3D = true 
}: GlassCardProps) {
  const [transform, setTransform] = useState("")
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!hover3D || !cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`)
  }

  const handleMouseLeave = () => {
    setTransform("")
  }

  const glowClasses = {
    blue: "hover:shadow-[0_0_30px_oklch(0.65_0.25_250/0.3)]",
    cyan: "hover:shadow-[0_0_30px_oklch(0.75_0.15_190/0.3)]",
    purple: "hover:shadow-[0_0_30px_oklch(0.6_0.25_300/0.3)]"
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={cn(
        "glass-card rounded-2xl p-6 transition-all duration-300",
        glowClasses[glowColor],
        className
      )}
    >
      {children}
    </div>
  )
}
