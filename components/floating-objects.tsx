"use client"

import { useEffect, useRef } from "react"

export function FloatingObjects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    interface Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      pulsePhase: number
      pulseSpeed: number
      parallaxSpeed: number
      baseY: number
    }

    class GlowingParticle implements Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      pulsePhase: number
      pulseSpeed: number
      parallaxSpeed: number
      baseY: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.baseY = Math.random() * canvas.height
        this.y = this.baseY
        this.size = Math.random() * 4 + 2
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5

        const colors = [
          "168, 85, 247", // Purple
          "34, 211, 238", // Cyan
          "251, 146, 60", // Orange
          "139, 92, 246", // Violet
          "14, 165, 233", // Blue
        ]
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.pulsePhase = Math.random() * Math.PI * 2
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.parallaxSpeed = Math.random() * 0.3 + 0.2
      }

      update(scrollY: number) {
        this.x += this.speedX
        this.y = this.baseY + scrollY * this.parallaxSpeed + this.speedY
        this.pulsePhase += this.pulseSpeed

        if (this.x > canvas.width || this.x < 0) this.speedX *= -1
        if (this.y > canvas.height + 100) {
          this.baseY = -100
          this.y = this.baseY + scrollY * this.parallaxSpeed
        }
        if (this.y < -100) {
          this.baseY = canvas.height + 100
          this.y = this.baseY + scrollY * this.parallaxSpeed
        }
      }

      draw() {
        const pulse = Math.sin(this.pulsePhase) * 0.5 + 0.5
        const alpha = pulse * 0.4 + 0.2

        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 4)
        gradient.addColorStop(0, `rgba(${this.color}, ${alpha})`)
        gradient.addColorStop(0.5, `rgba(${this.color}, ${alpha * 0.3})`)
        gradient.addColorStop(1, `rgba(${this.color}, 0)`)

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const particles: GlowingParticle[] = []
    for (let i = 0; i < 80; i++) {
      particles.push(new GlowingParticle())
    }

    let scrollY = 0
    const handleScroll = () => {
      scrollY = window.scrollY
    }
    window.addEventListener("scroll", handleScroll)

    const animate = () => {
      ctx.fillStyle = "rgba(10, 15, 30, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.update(scrollY)
        particle.draw()
      })

      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      style={{
        background: "linear-gradient(135deg, #0d0a1a 0%, #120e24 25%, #1a1230 50%, #120e24 75%, #0d0a1a 100%)",
      }}
    />
  )
}
