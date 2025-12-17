"use client"

import { useEffect, useState } from "react"

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([])

  useEffect(() => {
    let trailId = 0

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)

      setTrail((prev) => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: trailId++ }]

        // Keep only last 8 dots
        return newTrail.slice(-8)
      })
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
      setTrail([])
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <>
      <div
        className="pointer-events-none fixed z-50 h-4 w-4 rounded-full border-2 border-primary bg-primary/20 transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />

      {trail.map((dot, index) => (
        <div
          key={dot.id}
          className="pointer-events-none fixed z-40 h-2 w-2 rounded-full bg-primary"
          style={{
            opacity: (index / trail.length) * 0.5,
            left: `${dot.x}px`,
            top: `${dot.y}px`,
            transform: "translate(-50%, -50%)",
            transition: "opacity 0.3s ease-out",
          }}
        />
      ))}

      <div
        className="pointer-events-none fixed z-30 h-8 w-8 rounded-full border border-primary/30 transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  )
}
