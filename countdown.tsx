"use client"

import { useEffect, useRef, useState } from "react"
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

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeLeft(): TimeLeft {
  const weddingDate = new Date("2026-04-23T19:00:00+05:30")
  const now = new Date()
  const diff = weddingDate.getTime() - now.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountdownBox({
  value,
  label,
  delay,
  isInView,
}: {
  value: number
  label: string
  delay: number
  isInView: boolean
}) {
  return (
    <div
      className={`flex flex-col items-center gap-2 transition-all duration-[1.5s] ease-out ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="relative flex items-center justify-center w-[60px] h-[60px] md:w-[80px] md:h-[80px] rounded-sm gold-glow flex-shrink-0"
        style={{
          background: "hsl(0, 38%, 12%)",
          border: "1px solid hsl(38, 35%, 32%)",
        }}
      >
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-gold/40" />
        <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-gold/40" />
        <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-gold/40" />
        <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-gold/40" />

        <span
          className="font-serif text-2xl md:text-3xl font-light tabular-nums"
          style={{ color: "hsl(38, 55%, 62%)" }}
        >
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span
        className="font-serif text-[9px] md:text-[10px] tracking-[0.2em] uppercase"
        style={{ color: "hsl(38, 25%, 45%)" }}
      >
        {label}
      </span>
    </div>
  )
}

export function Countdown() {
  const { ref, isInView } = useInView(0.15)
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      ref={ref}
      className="snap-section relative flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, hsl(0, 30%, 8%) 0%, hsl(0, 35%, 10%) 50%, hsl(0, 30%, 8%) 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(60,20,20,0.3) 0%, transparent 60%)",
        }}
      />

      <GoldParticles count={10} />

      <div className="relative z-10 flex flex-col items-center px-4 py-12 w-full max-w-md mx-auto text-center box-border">
        {/* Heading */}
        <div
          className={`mb-10 transition-all duration-[1.5s] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className="font-script text-4xl md:text-5xl gold-shimmer mb-2 leading-[1.4]"
            style={{ paddingTop: "0.2em" }}
          >
            Countdown
          </h2>
        </div>

        {/* Timer boxes */}
        <div className="flex items-center justify-center gap-2 md:gap-4 w-full max-w-sm mx-auto px-2">
          <CountdownBox value={timeLeft.days} label="Days" delay={200} isInView={isInView} />
          <div className="font-serif text-lg md:text-2xl gold-text mt-[-20px] flex-shrink-0" aria-hidden="true">:</div>
          <CountdownBox value={timeLeft.hours} label="Hours" delay={400} isInView={isInView} />
          <div className="font-serif text-lg md:text-2xl gold-text mt-[-20px] flex-shrink-0" aria-hidden="true">:</div>
          <CountdownBox value={timeLeft.minutes} label="Min" delay={600} isInView={isInView} />
          <div className="font-serif text-lg md:text-2xl gold-text mt-[-20px] flex-shrink-0" aria-hidden="true">:</div>
          <CountdownBox value={timeLeft.seconds} label="Sec" delay={800} isInView={isInView} />
        </div>

        {/* Subtitle */}
        <div
          className={`mt-10 transition-all duration-[1.5s] delay-[1000ms] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p
            className="font-serif text-base md:text-lg tracking-[0.15em] italic"
            style={{ color: "hsl(38, 25%, 50%)" }}
          >
            Until the big day
          </p>
        </div>
      </div>
    </section>
  )
}
