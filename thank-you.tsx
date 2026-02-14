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

export function ThankYou() {
  const { ref, isInView } = useInView(0.15)

  return (
    <section
      ref={ref}
      className="snap-section relative flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(0, 40%, 14%)" }}
    >
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      <GoldParticles count={10} />

      {/* Gold border frame */}
      <div className="relative z-10 mx-6 max-w-md w-full">
        <div
          className="relative p-10 md:p-14 rounded-sm gold-glow"
          style={{
            border: "1px solid hsl(38, 35%, 32%)",
            background: "hsl(0, 38%, 12%)",
          }}
        >
          {/* Inner border */}
          <div
            className="absolute inset-3 rounded-sm pointer-events-none"
            style={{ border: "1px solid hsl(38, 30%, 25%)" }}
          />

          {/* Inner glow */}
          <div
            className="absolute inset-0 rounded-sm pointer-events-none"
            style={{
              boxShadow: "inset 0 0 40px rgba(191,155,90,0.05)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Thank You heading */}
            <div
              className={`mb-8 transition-all duration-[1.5s] ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2
                className="font-script text-5xl md:text-6xl gold-shimmer leading-[1.4]"
                style={{ paddingTop: "0.2em", paddingBottom: "0.1em" }}
              >
                Thank You
              </h2>
            </div>

            {/* Message */}
            <div
              className={`mb-10 transition-all duration-[1.5s] delay-300 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p
                className="font-serif text-base md:text-lg leading-relaxed tracking-wide italic"
                style={{ color: "hsl(40, 25%, 65%)" }}
              >
                Your presence is the greatest gift we could receive.
              </p>
              <p
                className="font-serif text-base md:text-lg leading-relaxed tracking-wide italic mt-3"
                style={{ color: "hsl(40, 25%, 65%)" }}
              >
                We would be honored to celebrate this special moment with you.
              </p>
            </div>

            {/* Divider */}
            <div
              className={`mb-8 transition-all duration-[1.5s] delay-500 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="flex items-center justify-center gap-3" aria-hidden="true">
                <div className="w-10 h-px" style={{ background: "linear-gradient(90deg, transparent, hsl(38, 40%, 40%))" }} />
                <div className="w-1 h-1 rounded-full" style={{ background: "hsl(38, 40%, 45%)" }} />
                <div className="w-10 h-px" style={{ background: "linear-gradient(90deg, hsl(38, 40%, 40%), transparent)" }} />
              </div>
            </div>

            {/* Monogram */}
            <div
              className={`transition-all duration-[1.5s] delay-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p
                className="font-script text-3xl md:text-4xl gold-shimmer gold-glow-text leading-[1.4]"
                style={{ paddingTop: "0.15em" }}
              >
                U & U
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
