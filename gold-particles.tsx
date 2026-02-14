"use client"

import { useEffect, useRef } from "react"

export function GoldParticles({ count = 12 }: { count?: number }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const particles: HTMLDivElement[] = []

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div")
      const size = Math.random() * 3 + 1
      const left = Math.random() * 100
      const delay = Math.random() * 8
      const duration = Math.random() * 6 + 6

      particle.style.cssText = `
        position: absolute;
        bottom: -10px;
        left: ${left}%;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, hsl(38, 55%, 68%) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        animation: floatUp ${duration}s ease-in ${delay}s infinite;
        will-change: transform, opacity;
      `
      container.appendChild(particle)
      particles.push(particle)
    }

    return () => {
      particles.forEach((p) => p.remove())
    }
  }, [count])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    />
  )
}
