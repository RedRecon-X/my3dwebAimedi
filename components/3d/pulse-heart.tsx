"use client"

import { useEffect, useRef } from "react"

interface PulseHeartProps {
  className?: string
  bpm?: number
}

export function PulseHeart({ className, bpm = 72 }: PulseHeartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0
    const beatInterval = 60000 / bpm // ms per beat

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2
      canvas.height = canvas.offsetHeight * 2
      ctx.scale(2, 2)
    }

    resize()
    window.addEventListener("resize", resize)

    const drawHeart = (x: number, y: number, size: number, alpha: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size / 30, size / 30)
      
      ctx.beginPath()
      ctx.moveTo(0, -10)
      ctx.bezierCurveTo(-15, -25, -30, -5, 0, 20)
      ctx.bezierCurveTo(30, -5, 15, -25, 0, -10)
      ctx.closePath()

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 30)
      gradient.addColorStop(0, `rgba(255, 100, 100, ${alpha})`)
      gradient.addColorStop(0.5, `rgba(255, 50, 100, ${alpha * 0.8})`)
      gradient.addColorStop(1, `rgba(200, 50, 100, ${alpha * 0.5})`)
      
      ctx.fillStyle = gradient
      ctx.fill()

      // Glow effect
      ctx.shadowColor = `rgba(255, 100, 100, ${alpha * 0.5})`
      ctx.shadowBlur = 20
      ctx.fill()

      ctx.restore()
    }

    const drawECG = (centerY: number, width: number, height: number) => {
      const points: number[] = []
      const segments = 100

      for (let i = 0; i < segments; i++) {
        const x = (i / segments) * width
        const phase = (time * 0.1 + i * 0.1) % (Math.PI * 4)
        
        let y = centerY

        // Create ECG wave pattern
        const normalizedPhase = phase % (Math.PI * 2)
        
        if (normalizedPhase < 0.3) {
          y = centerY
        } else if (normalizedPhase < 0.4) {
          y = centerY - height * 0.1
        } else if (normalizedPhase < 0.5) {
          y = centerY + height * 0.05
        } else if (normalizedPhase < 0.7) {
          y = centerY - height * 0.8 * Math.sin((normalizedPhase - 0.5) / 0.2 * Math.PI)
        } else if (normalizedPhase < 0.85) {
          y = centerY + height * 0.2 * Math.sin((normalizedPhase - 0.7) / 0.15 * Math.PI)
        } else if (normalizedPhase < 1.0) {
          y = centerY + height * 0.15 * Math.sin((normalizedPhase - 0.85) / 0.15 * Math.PI)
        } else {
          y = centerY
        }

        points.push(x, y)
      }

      ctx.beginPath()
      ctx.moveTo(points[0], points[1])
      
      for (let i = 2; i < points.length; i += 2) {
        ctx.lineTo(points[i], points[i + 1])
      }

      const gradient = ctx.createLinearGradient(0, 0, width, 0)
      gradient.addColorStop(0, "rgba(100, 180, 255, 0)")
      gradient.addColorStop(0.3, "rgba(100, 180, 255, 0.8)")
      gradient.addColorStop(0.7, "rgba(100, 180, 255, 0.8)")
      gradient.addColorStop(1, "rgba(100, 180, 255, 0)")

      ctx.strokeStyle = gradient
      ctx.lineWidth = 2
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.stroke()

      // Glow
      ctx.shadowColor = "rgba(100, 180, 255, 0.5)"
      ctx.shadowBlur = 10
      ctx.stroke()
    }

    const draw = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      ctx.clearRect(0, 0, width, height)

      // Calculate beat animation
      const beatPhase = (Date.now() % beatInterval) / beatInterval
      const beatScale = 1 + Math.sin(beatPhase * Math.PI * 2) * 0.1
      const beatAlpha = 0.8 + Math.sin(beatPhase * Math.PI * 2) * 0.2

      // Draw pulsing rings
      const ringCount = 3
      for (let i = 0; i < ringCount; i++) {
        const ringPhase = (beatPhase + i * 0.3) % 1
        const ringSize = 40 + ringPhase * 60
        const ringAlpha = (1 - ringPhase) * 0.3

        ctx.beginPath()
        ctx.arc(width / 2, height * 0.35, ringSize, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255, 100, 100, ${ringAlpha})`
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // Draw heart
      drawHeart(width / 2, height * 0.35, 35 * beatScale, beatAlpha)

      // Draw ECG line
      drawECG(height * 0.75, width, 30)

      time++
      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
    }
  }, [bpm])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", height: "100%" }}
    />
  )
}
