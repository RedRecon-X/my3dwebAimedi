"use client"

import { useEffect, useRef } from "react"

interface NeuralNetworkProps {
  className?: string
}

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  connections: number[]
}

export function NeuralNetwork({ className }: NeuralNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0
    const nodes: Node[] = []
    const nodeCount = 30

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2
      canvas.height = canvas.offsetHeight * 2
      ctx.scale(2, 2)

      // Initialize nodes on resize
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      nodes.length = 0
      for (let i = 0; i < nodeCount; i++) {
        const node: Node = {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          connections: [],
        }
        nodes.push(node)
      }

      // Create connections
      for (let i = 0; i < nodes.length; i++) {
        const connectionCount = Math.floor(Math.random() * 3) + 1
        for (let j = 0; j < connectionCount; j++) {
          const target = Math.floor(Math.random() * nodes.length)
          if (target !== i && !nodes[i].connections.includes(target)) {
            nodes[i].connections.push(target)
          }
        }
      }
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      ctx.clearRect(0, 0, width, height)

      // Update node positions
      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy

        // Bounce off walls
        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1

        // Keep in bounds
        node.x = Math.max(0, Math.min(width, node.x))
        node.y = Math.max(0, Math.min(height, node.y))
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        for (const targetIdx of node.connections) {
          const target = nodes[targetIdx]
          const distance = Math.sqrt(
            Math.pow(target.x - node.x, 2) + Math.pow(target.y - node.y, 2)
          )
          
          if (distance < 150) {
            const alpha = 1 - distance / 150

            // Animated pulse along connection
            const pulsePhase = (time * 0.05 + i * 0.2) % 1
            const pulseX = node.x + (target.x - node.x) * pulsePhase
            const pulseY = node.y + (target.y - node.y) * pulsePhase

            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(target.x, target.y)
            ctx.strokeStyle = `rgba(100, 180, 255, ${alpha * 0.3})`
            ctx.lineWidth = 1
            ctx.stroke()

            // Draw pulse
            ctx.beginPath()
            ctx.arc(pulseX, pulseY, 2, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(100, 255, 200, ${alpha})`
            ctx.fill()
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        const pulseScale = 1 + Math.sin(time * 0.05 + i) * 0.2
        const size = 4 * pulseScale

        // Glow
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, size * 3
        )
        gradient.addColorStop(0, "rgba(100, 180, 255, 0.8)")
        gradient.addColorStop(0.5, "rgba(100, 180, 255, 0.2)")
        gradient.addColorStop(1, "rgba(100, 180, 255, 0)")

        ctx.beginPath()
        ctx.arc(node.x, node.y, size * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Core
        ctx.beginPath()
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(150, 200, 255, 1)"
        ctx.fill()
      }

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
