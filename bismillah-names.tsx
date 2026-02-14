"use client"

import { useEffect, useRef, useState } from "react"
import { GoldParticles } from "./gold-particles"

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-4" aria-hidden="true">
      <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold/40" />
      <svg width="20" height="20" viewBox="0 0 20 20" className="text-gold/50">
        <path
          d="M10 2 L12 8 L18 10 L12 12 L10 18 L8 12 L2 10 L8 8 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <circle cx="10" cy="10" r="2" fill="currentColor" opacity="0.3" />
      </svg>
      <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold/40" />
    </div>
  )
}

function FlourishDivider() {
  return (
    <div className="flex items-center justify-center py-5" aria-hidden="true">
      <svg width="200" height="30" viewBox="0 0 200 30" className="text-gold/40">
        <path
          d="M20 15 Q50 5 100 15 Q150 25 180 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M30 15 Q60 8 100 15 Q140 22 170 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <circle cx="100" cy="15" r="2" fill="currentColor" opacity="0.5" />
        <circle cx="85" cy="13" r="1" fill="currentColor" opacity="0.3" />
        <circle cx="115" cy="17" r="1" fill="currentColor" opacity="0.3" />
      </svg>
    </div>
  )
}

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isInView }
}

export function BismillahNames() {
  const { ref: sectionRef, isInView } = useInView(0.15)

  return (
    <section
      ref={sectionRef}
      className="snap-section relative flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(0, 38%, 14%)" }}
    >
      {/* Floral emboss texture */}
      <div className="absolute inset-0 floral-emboss" />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      <GoldParticles count={8} />

      <div className="relative z-10 flex flex-col items-center px-8 py-16 max-w-lg mx-auto text-center">
        {/* Bismillah Arabic Calligraphy */}
        <div
          className={`transition-all duration-[1.5s] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="text-3xl md:text-4xl leading-relaxed mb-3"
            style={{
              fontFamily: "'Noto Naskh Arabic', serif",
              color: "hsl(38, 55%, 62%)",
              textShadow: "0 0 30px rgba(191,155,90,0.15)",
              direction: "rtl",
            }}
            lang="ar"
          >
            {"بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"}
          </p>
          <p
            className="font-serif text-sm md:text-base tracking-[0.15em] italic"
            style={{ color: "hsl(38, 30%, 55%)" }}
          >
            In the name of Allah, the Most Gracious, the Most Merciful
          </p>
        </div>

        <GoldDivider />

        {/* Invitation text */}
        <div
          className={`transition-all duration-[1.5s] delay-300 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="font-serif text-base md:text-lg tracking-[0.1em] mb-8"
            style={{ color: "hsl(40, 25%, 70%)" }}
          >
            We cordially invite you to celebrate the wedding of
          </p>
        </div>

        {/* Groom name */}
        <div
          className={`transition-all duration-[1.5s] delay-500 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className="font-script text-5xl md:text-6xl gold-shimmer mb-2 leading-[1.4]"
            style={{ paddingTop: "0.25em", paddingBottom: "0.15em" }}
          >
            Unais Gaziani
          </h2>
          <p
            className="font-serif text-sm md:text-base tracking-[0.15em]"
            style={{ color: "hsl(38, 25%, 50%)" }}
          >
            s/o Sajid Amin Gaziani
          </p>
        </div>

        {/* Flourish divider */}
        <div
          className={`transition-all duration-[1.5s] delay-700 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <FlourishDivider />
        </div>

        {/* Bride name */}
        <div
          className={`transition-all duration-[1.5s] delay-[900ms] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className="font-script text-5xl md:text-6xl gold-shimmer mb-2 leading-[1.4]"
            style={{ paddingTop: "0.25em", paddingBottom: "0.15em" }}
          >
            Unaiza Khan
          </h2>
          <p
            className="font-serif text-sm md:text-base tracking-[0.15em]"
            style={{ color: "hsl(38, 25%, 50%)" }}
          >
            d/o Shakeel Ashraf Khan
          </p>
        </div>

        {/* Bottom ornament */}
        <div
          className={`mt-8 transition-all duration-[1.5s] delay-[1100ms] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <GoldDivider />
        </div>
      </div>
    </section>
  )
}
