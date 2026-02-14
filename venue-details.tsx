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

function PalaceSilhouette() {
  return (
    <svg
      viewBox="0 0 300 80"
      className="w-64 md:w-80 h-auto mb-6"
      aria-hidden="true"
    >
      <g fill="none" stroke="hsl(38, 45%, 45%)" strokeWidth="0.8" opacity="0.5">
        {/* Main dome */}
        <path d="M130 40 Q150 10 170 40" />
        <path d="M145 40 Q150 25 155 40" />
        {/* Dome tip */}
        <line x1="150" y1="10" x2="150" y2="6" />
        <circle cx="150" cy="5" r="1.5" />
        {/* Main building */}
        <rect x="110" y="40" width="80" height="35" rx="1" />
        {/* Windows */}
        <path d="M125 50 Q130 45 135 50 L135 60 L125 60 Z" />
        <path d="M145 50 Q150 45 155 50 L155 60 L145 60 Z" />
        <path d="M165 50 Q170 45 175 50 L175 60 L165 60 Z" />
        {/* Left minaret */}
        <rect x="95" y="30" width="12" height="45" rx="1" />
        <path d="M95 30 Q101 20 107 30" />
        <line x1="101" y1="20" x2="101" y2="15" />
        <circle cx="101" cy="14" r="1" />
        {/* Right minaret */}
        <rect x="193" y="30" width="12" height="45" rx="1" />
        <path d="M193 30 Q199 20 205 30" />
        <line x1="199" y1="20" x2="199" y2="15" />
        <circle cx="199" cy="14" r="1" />
        {/* Left wing */}
        <rect x="60" y="50" width="50" height="25" rx="1" />
        <path d="M70 55 Q75 50 80 55 L80 62 L70 62 Z" />
        <path d="M85 55 Q90 50 95 55 L95 62 L85 62 Z" />
        {/* Right wing */}
        <rect x="190" y="50" width="50" height="25" rx="1" />
        <path d="M205 55 Q210 50 215 55 L215 62 L205 62 Z" />
        <path d="M220 55 Q225 50 230 55 L230 62 L220 62 Z" />
        {/* Base line */}
        <line x1="40" y1="75" x2="260" y2="75" />
        {/* Steps */}
        <line x1="130" y1="75" x2="170" y2="75" strokeWidth="1.2" />
        <line x1="135" y1="78" x2="165" y2="78" strokeWidth="0.6" />
      </g>
    </svg>
  )
}

function GoldLineDivider() {
  return (
    <div className="flex items-center justify-center gap-2 py-4" aria-hidden="true">
      <div className="w-12 h-px" style={{ background: "linear-gradient(90deg, transparent, hsl(38, 45%, 45%))" }} />
      <div className="w-1.5 h-1.5 rounded-full" style={{ background: "hsl(38, 45%, 45%)", opacity: 0.4 }} />
      <div className="w-12 h-px" style={{ background: "linear-gradient(90deg, hsl(38, 45%, 45%), transparent)" }} />
    </div>
  )
}

export function VenueDetails() {
  const { ref, isInView } = useInView(0.15)

  return (
    <section
      ref={ref}
      className="snap-section relative flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(0, 38%, 14%)" }}
    >
      <div className="absolute inset-0 floral-emboss" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      <GoldParticles count={8} />

      <div className="relative z-10 flex flex-col items-center px-6 py-12 max-w-lg mx-auto text-center">
        {/* Heading */}
        <div
          className={`mb-2 transition-all duration-[1.5s] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="font-serif text-base md:text-lg tracking-[0.15em] italic mb-6"
            style={{ color: "hsl(38, 25%, 55%)" }}
          >
            The celebration will take place at
          </p>
        </div>

        {/* Palace silhouette */}
        <div
          className={`transition-all duration-[1.5s] delay-200 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <PalaceSilhouette />
        </div>

        {/* Venue name */}
        <div
          className={`transition-all duration-[1.5s] delay-400 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className="font-script text-4xl md:text-5xl gold-shimmer mb-3 leading-[1.4]"
            style={{ paddingTop: "0.2em" }}
          >
            Mannat Wedding Hall
          </h2>
        </div>

        {/* Address */}
        <div
          className={`transition-all duration-[1.5s] delay-500 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="font-serif text-sm md:text-base tracking-[0.1em] leading-relaxed"
            style={{ color: "hsl(40, 25%, 65%)" }}
          >
            {"St. Mary's Hall, next to Rehmaniya Hospital"}
          </p>
          <p
            className="font-serif text-sm md:text-base tracking-[0.1em]"
            style={{ color: "hsl(40, 25%, 65%)" }}
          >
            Kausa-Mumbra
          </p>
        </div>

        <GoldLineDivider />

        {/* Date */}
        <div
          className={`transition-all duration-[1.5s] delay-600 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="font-serif text-lg md:text-xl tracking-[0.2em] font-medium"
            style={{ color: "hsl(38, 55%, 62%)" }}
          >
            23 April 2026
          </p>
        </div>

        <GoldLineDivider />

        {/* Nikah time */}
        <div
          className={`transition-all duration-[1.5s] delay-700 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="font-serif text-sm md:text-base tracking-[0.1em] leading-relaxed"
            style={{ color: "hsl(40, 25%, 65%)" }}
          >
            Nikah ceremony begins at
          </p>
          <p
            className="font-serif text-lg md:text-xl tracking-[0.2em] font-medium mt-1"
            style={{ color: "hsl(38, 50%, 60%)" }}
          >
            7:00 PM
          </p>
        </div>

        <GoldLineDivider />

        {/* Reception time */}
        <div
          className={`transition-all duration-[1.5s] delay-[800ms] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="font-serif text-sm md:text-base tracking-[0.1em] leading-relaxed"
            style={{ color: "hsl(40, 25%, 65%)" }}
          >
            Reception and dinner will follow from
          </p>
          <p
            className="font-serif text-lg md:text-xl tracking-[0.2em] font-medium mt-1"
            style={{ color: "hsl(38, 50%, 60%)" }}
          >
            7:30 PM until 11:30 PM
          </p>
        </div>
      </div>
    </section>
  )
}
