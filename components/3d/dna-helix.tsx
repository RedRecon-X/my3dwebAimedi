"use client"

import { useEffect, useRef } from "react"

interface DNAHelixProps {
  className?: string
}

export function DNAHelix({ className }: DNAHelixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2
      canvas.height = canvas.offsetHeight * 2
      ctx.scale(2, 2)
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2
      const amplitude = width * 0.3
      const segments = 20
      const spacing = height / segments

      // Draw DNA helix
      for (let i = 0; i < segments; i++) {
        const y = i * spacing
        const phase = time * 0.02 + i * 0.3

        const x1 = centerX + Math.sin(phase) * amplitude
        const x2 = centerX + Math.sin(phase + Math.PI) * amplitude

        // Calculate z-depth for 3D effect
        const z1 = Math.cos(phase)
        const z2 = Math.cos(phase + Math.PI)

        const size1 = 4 + z1 * 2
        const size2 = 4 + z2 * 2
        const alpha1 = 0.5 + z1 * 0.3
        const alpha2 = 0.5 + z2 * 0.3

        // Draw connecting line (base pair)
        ctx.beginPath()
        ctx.moveTo(x1, y)
        ctx.lineTo(x2, y)
        ctx.strokeStyle = `rgba(100, 180, 255, ${(alpha1 + alpha2) / 4})`
        ctx.lineWidth = 1
        ctx.stroke()

        // Draw helix points
        ctx.beginPath()
        ctx.arc(x1, y, size1, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(100, 180, 255, ${alpha1})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(x2, y, size2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(180, 100, 255, ${alpha2})`
        ctx.fill()
      }

      // Draw connecting backbone lines
      ctx.beginPath()
      for (let i = 0; i < segments; i++) {
        const y = i * spacing
        const phase = time * 0.02 + i * 0.3
        const x = centerX + Math.sin(phase) * amplitude

        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.strokeStyle = "rgba(100, 180, 255, 0.3)"
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.beginPath()
      for (let i = 0; i < segments; i++) {
        const y = i * spacing
        const phase = time * 0.02 + i * 0.3 + Math.PI
        const x = centerX + Math.sin(phase) * amplitude

        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.strokeStyle = "rgba(180, 100, 255, 0.3)"
      ctx.lineWidth = 2
      ctx.stroke()

      time++
      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", height: "100%" }}
    />
  )
}
