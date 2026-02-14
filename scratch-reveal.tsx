"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { GoldParticles } from "./gold-particles"

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); observer.unobserve(el) } },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, isInView }
}

interface ScratchDiscProps {
  label: string
  value: string
  delay: number
  isInView: boolean
  onReveal: () => void
}

function ScratchDisc({ label, value, delay, isInView, onReveal }: ScratchDiscProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [revealed, setRevealed] = useState(false)
  const isDrawing = useRef(false)
  const lastPos = useRef<{ x: number; y: number } | null>(null)
  const hasRevealed = useRef(false)
  const checkCounter = useRef(0)

  const size = 110
  const brushRadius = 26

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)

    // Draw metallic cover with rich gradient
    const grad = ctx.createLinearGradient(0, 0, size, size)
    grad.addColorStop(0, "hsl(38, 42%, 52%)")
    grad.addColorStop(0.15, "hsl(40, 52%, 68%)")
    grad.addColorStop(0.3, "hsl(38, 48%, 58%)")
    grad.addColorStop(0.5, "hsl(42, 55%, 72%)")
    grad.addColorStop(0.7, "hsl(38, 42%, 55%)")
    grad.addColorStop(0.85, "hsl(40, 52%, 68%)")
    grad.addColorStop(1, "hsl(38, 42%, 52%)")

    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    ctx.fillStyle = grad
    ctx.fill()

    // Add radial highlight for 3D metallic feel
    const radGrad = ctx.createRadialGradient(size * 0.35, size * 0.35, 0, size * 0.5, size * 0.5, size * 0.5)
    radGrad.addColorStop(0, "rgba(255, 235, 190, 0.3)")
    radGrad.addColorStop(0.5, "rgba(255, 235, 190, 0.08)")
    radGrad.addColorStop(1, "rgba(0, 0, 0, 0.15)")
    ctx.globalCompositeOperation = "source-atop"
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    ctx.fillStyle = radGrad
    ctx.fill()

    // Add subtle crosshatch texture
    ctx.globalCompositeOperation = "source-atop"
    ctx.globalAlpha = 0.05
    for (let i = -size; i < size * 2; i += 4) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i + size, size)
      ctx.strokeStyle = "hsl(35, 20%, 30%)"
      ctx.lineWidth = 0.5
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = "source-over"
  }, [])

  const getPos = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const scaleX = size / rect.width
    const scaleY = size / rect.height
    if ("touches" in e && e.touches.length > 0) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      }
    }
    if ("clientX" in e) {
      return {
        x: ((e as React.MouseEvent).clientX - rect.left) * scaleX,
        y: ((e as React.MouseEvent).clientY - rect.top) * scaleY,
      }
    }
    return { x: 0, y: 0 }
  }, [])

  const drawScratchLine = useCallback((from: { x: number; y: number }, to: { x: number; y: number }) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    ctx.globalCompositeOperation = "destination-out"

    const dx = to.x - from.x
    const dy = to.y - from.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    const steps = Math.max(1, Math.floor(dist / 2))

    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const x = from.x + dx * t
      const y = from.y + dy * t

      // Main brush stroke
      ctx.beginPath()
      ctx.arc(x * dpr, y * dpr, brushRadius * dpr, 0, Math.PI * 2)
      ctx.fill()

      // Soft edge for metallic peel effect
      ctx.globalAlpha = 0.5
      ctx.beginPath()
      ctx.arc(x * dpr, y * dpr, (brushRadius + 4) * dpr, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1
    }

    ctx.globalCompositeOperation = "source-over"
  }, [])

  const checkReveal = useCallback(() => {
    if (hasRevealed.current) return
    // Only check every 3rd call for performance
    checkCounter.current++
    if (checkCounter.current % 3 !== 0) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let transparent = 0
    const step = 20
    const total = Math.floor(imageData.data.length / 4 / (step / 4))
    for (let i = 3; i < imageData.data.length; i += step) {
      if (imageData.data[i] < 128) transparent++
    }
    const pct = (transparent / total) * 100

    if (pct > 22) {
      hasRevealed.current = true
      setRevealed(true)
      onReveal()
    }
  }, [onReveal])

  const handleStart = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    isDrawing.current = true
    const pos = getPos(e)
    lastPos.current = pos
    drawScratchLine(pos, pos)
  }, [getPos, drawScratchLine])

  const handleMove = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    if (!isDrawing.current) return
    e.preventDefault()
    e.stopPropagation()
    const pos = getPos(e)
    const from = lastPos.current || pos
    drawScratchLine(from, pos)
    lastPos.current = pos
    checkReveal()
  }, [getPos, drawScratchLine, checkReveal])

  const handleEnd = useCallback(() => {
    isDrawing.current = false
    lastPos.current = null
    checkReveal()
  }, [checkReveal])

  return (
    <div
      className={`flex flex-col items-center gap-2 transition-all duration-[1.5s] ease-out flex-shrink-0 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <p
        className="font-serif text-[10px] tracking-[0.25em] uppercase"
        style={{ color: "hsl(38, 30%, 50%)" }}
      >
        {label}
      </p>

      <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
        {/* Hidden value underneath */}
        <div
          className={`absolute inset-0 flex items-center justify-center rounded-full transition-all duration-700 ${
            revealed ? "gold-glow" : ""
          }`}
          style={{
            background: "hsl(0, 38%, 14%)",
            border: "1px solid hsl(38, 30%, 30%)",
          }}
        >
          <span
            className="font-serif text-xl md:text-2xl font-semibold tracking-wider"
            style={{ color: "hsl(38, 55%, 62%)" }}
          >
            {value}
          </span>
        </div>

        {/* Shimmer ring on reveal */}
        {revealed && (
          <div
            className="absolute inset-[-2px] rounded-full pointer-events-none"
            style={{
              background: "linear-gradient(135deg, rgba(191,155,90,0.4), transparent 40%, rgba(191,155,90,0.4) 60%, transparent)",
              backgroundSize: "200% 200%",
              animation: "metallicShift 2s ease infinite",
              WebkitMask: "radial-gradient(circle, transparent 48%, black 49%, black 51%, transparent 52%)",
              mask: "radial-gradient(circle, transparent 48%, black 49%, black 51%, transparent 52%)",
            }}
          />
        )}

        {/* Scratch canvas on top */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 rounded-full cursor-pointer transition-opacity duration-700 ${
            revealed ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{
            width: size,
            height: size,
            touchAction: "none",
          }}
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
          aria-label={`Scratch to reveal ${label}`}
        />
      </div>
    </div>
  )
}

/* Gold Confetti -- slow, elegant, refined */
function GoldConfetti() {
  const confettiPieces = useRef(
    Array.from({ length: 35 }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3.5 + Math.random() * 3,
      size: 3 + Math.random() * 5,
      rotation: Math.random() * 360,
      swayAmount: 15 + Math.random() * 30,
      hue: 36 + Math.random() * 8,
      saturation: 45 + Math.random() * 20,
      lightness: 55 + Math.random() * 18,
      opacity: 0.4 + Math.random() * 0.4,
      shape: Math.random() > 0.5 ? "rect" : "circle",
    }))
  ).current

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {confettiPieces.map((p, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${p.left}%`,
            top: "-8px",
            width: p.shape === "rect" ? p.size : p.size * 0.8,
            height: p.shape === "rect" ? p.size * 0.4 : p.size * 0.8,
            borderRadius: p.shape === "circle" ? "50%" : "1px",
            background: `hsl(${p.hue}, ${p.saturation}%, ${p.lightness}%)`,
            opacity: 0,
            animation: `confetti-fall-${i} ${p.duration}s ease-in-out ${p.delay}s forwards`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
      <style>{`
        ${confettiPieces.map((p, i) => `
          @keyframes confetti-fall-${i} {
            0% {
              transform: translateY(0) rotate(${p.rotation}deg) translateX(0);
              opacity: 0;
            }
            8% { opacity: ${p.opacity}; }
            50% {
              transform: translateY(45vh) rotate(${p.rotation + 180}deg) translateX(${p.swayAmount}px);
              opacity: ${p.opacity * 0.7};
            }
            100% {
              transform: translateY(100vh) rotate(${p.rotation + 360}deg) translateX(${-p.swayAmount * 0.5}px);
              opacity: 0;
            }
          }
        `).join("")}
      `}</style>
    </div>
  )
}

export function ScratchReveal() {
  const { ref, isInView } = useInView(0.15)
  const [revealedCount, setRevealedCount] = useState(0)
  const allRevealed = revealedCount >= 3

  const handleDiscReveal = useCallback(() => {
    setRevealedCount((prev) => prev + 1)
  }, [])

  return (
    <section
      ref={ref}
      className="snap-section relative flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(0, 35%, 12%)" }}
    >
      <div className="absolute inset-0 floral-emboss" />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      <GoldParticles count={6} />

      {/* Gold confetti when all revealed */}
      {allRevealed && <GoldConfetti />}

      <div className="relative z-10 flex flex-col items-center px-4 py-10 w-full max-w-md mx-auto text-center box-border">
        {/* Heading */}
        <div
          className={`mb-4 transition-all duration-[1.5s] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className="font-script text-4xl md:text-5xl gold-shimmer leading-[1.5]"
            style={{ paddingTop: "0.25em", paddingBottom: "0.1em" }}
          >
            Reveal
          </h2>
          <p
            className="font-serif text-sm tracking-[0.2em] mt-1"
            style={{ color: "hsl(38, 25%, 50%)" }}
          >
            Scratch to discover the date
          </p>
        </div>

        {/* Scratch discs */}
        <div className="flex items-center justify-center gap-3 mt-6 mb-8 w-full flex-wrap">
          <ScratchDisc label="Day" value="23" delay={200} isInView={isInView} onReveal={handleDiscReveal} />
          <ScratchDisc label="Month" value="April" delay={400} isInView={isInView} onReveal={handleDiscReveal} />
          <ScratchDisc label="Year" value="2026" delay={600} isInView={isInView} onReveal={handleDiscReveal} />
        </div>

        {/* Save the date text with glow */}
        <div
          className={`transition-all duration-[1.5s] delay-500 ${
            allRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Soft radial glow behind text */}
          <div
            className="absolute left-1/2 -translate-x-1/2 w-48 h-20 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse, rgba(191,155,90,0.15) 0%, transparent 70%)",
              filter: "blur(10px)",
            }}
          />
          <p
            className="font-script text-3xl md:text-4xl gold-shimmer gold-glow-text leading-[1.5] relative"
            style={{ paddingTop: "0.2em", paddingBottom: "0.1em" }}
          >
            Save the Date
          </p>
        </div>
      </div>
    </section>
  )
}
