"use client"

import { useEffect, useRef, useState } from "react"
import { GoldParticles } from "./gold-particles"
import Image from "next/image"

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

function FlourishDivider() {
  return (
    <div className="flex items-center justify-center py-3" aria-hidden="true">
      <svg width="180" height="24" viewBox="0 0 200 30" className="opacity-50">
        <path
          d="M20 15 Q50 5 100 15 Q150 25 180 15"
          fill="none"
          stroke="hsl(38, 55%, 62%)"
          strokeWidth="0.8"
        />
        <path
          d="M30 15 Q60 8 100 15 Q140 22 170 15"
          fill="none"
          stroke="hsl(38, 55%, 62%)"
          strokeWidth="0.5"
        />
        <circle cx="100" cy="15" r="2" fill="hsl(38, 55%, 62%)" opacity="0.5" />
        <circle cx="85" cy="13" r="1" fill="hsl(38, 55%, 62%)" opacity="0.3" />
        <circle cx="115" cy="17" r="1" fill="hsl(38, 55%, 62%)" opacity="0.3" />
      </svg>
    </div>
  )
}

export function WeddingScene() {
  const { ref, isInView } = useInView(0.1)
  const [parallaxY, setParallaxY] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = sectionRef.current?.closest(".scroll-container")
    if (!container) return

    function handleScroll() {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const viewH = window.innerHeight
      const progress = (viewH - rect.top) / (viewH + rect.height)
      setParallaxY(Math.max(-15, Math.min(15, (progress - 0.5) * 30)))
    }

    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => container.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el
        ;(sectionRef as React.MutableRefObject<HTMLDivElement | null>).current = el
      }}
      className="snap-section relative flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(0, 30%, 6%)" }}
    >
      {/* Main cinematic image with parallax */}
      <div
        className={`absolute inset-0 transition-all duration-[2.5s] ease-out ${
          isInView ? "opacity-100 scale-100" : "opacity-0 scale-105"
        }`}
        style={{
          transform: `translateY(${parallaxY}px) scale(${isInView ? 1 : 1.05})`,
          willChange: "transform",
        }}
      >
        <Image
          src="/images/wedding-scene.jpg"
          alt="Cinematic wedding scene of a couple standing at a grand palace terrace overlooking scenic hills at golden hour, with a floral wedding arch and elegant chairs lining the aisle"
          fill
          className="object-cover"
          sizes="100vw"
          priority
          quality={90}
        />
      </div>

      {/* Dark gradient overlay for text readability - heavier at top, lighter in middle, medium at bottom */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: "linear-gradient(180deg, rgba(15,5,5,0.85) 0%, rgba(15,5,5,0.55) 25%, rgba(15,5,5,0.15) 50%, rgba(15,5,5,0.3) 75%, rgba(15,5,5,0.8) 100%)",
        }}
      />

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(ellipse at 50% 55%, transparent 35%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* Warm golden atmosphere overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(ellipse at 50% 40%, rgba(180,130,60,0.06) 0%, transparent 55%)",
        }}
      />

      {/* Text content overlaid on the image */}
      <div className="relative z-[4] flex flex-col items-center justify-center px-6 py-16 text-center w-full max-w-lg mx-auto h-full">
        {/* Top: Bismillah */}
        <div
          className={`transition-all duration-[2s] ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="text-2xl md:text-3xl leading-relaxed mb-2"
            style={{
              fontFamily: "'Noto Naskh Arabic', serif",
              color: "hsl(38, 55%, 65%)",
              textShadow: "0 2px 20px rgba(0,0,0,0.6), 0 0 40px rgba(191,155,90,0.15)",
              direction: "rtl",
            }}
            lang="ar"
          >
            {"بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"}
          </p>
          <p
            className="font-serif text-xs md:text-sm tracking-[0.15em] italic"
            style={{
              color: "hsl(38, 30%, 60%)",
              textShadow: "0 1px 10px rgba(0,0,0,0.8)",
            }}
          >
            In the name of Allah, the Most Gracious, the Most Merciful
          </p>
        </div>

        {/* Invitation text */}
        <div
          className={`mt-6 transition-all duration-[2s] delay-300 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="font-serif text-sm md:text-base tracking-[0.12em]"
            style={{
              color: "hsl(40, 28%, 75%)",
              textShadow: "0 1px 10px rgba(0,0,0,0.8)",
            }}
          >
            We cordially invite you to celebrate the wedding of
          </p>
        </div>

        {/* Groom name */}
        <div
          className={`mt-5 transition-all duration-[2s] delay-500 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className="font-script text-4xl md:text-5xl gold-shimmer leading-[1.4]"
            style={{
              paddingTop: "0.2em",
              paddingBottom: "0.1em",
              filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.5))",
            }}
          >
            Unais Gaziani
          </h2>
          <p
            className="font-serif text-xs md:text-sm tracking-[0.15em]"
            style={{
              color: "hsl(38, 25%, 55%)",
              textShadow: "0 1px 8px rgba(0,0,0,0.8)",
            }}
          >
            s/o Sajid Amin Gaziani
          </p>
        </div>

        <FlourishDivider />

        {/* Bride name */}
        <div
          className={`transition-all duration-[2s] delay-700 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className="font-script text-4xl md:text-5xl gold-shimmer leading-[1.4]"
            style={{
              paddingTop: "0.2em",
              paddingBottom: "0.1em",
              filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.5))",
            }}
          >
            Unaiza Khan
          </h2>
          <p
            className="font-serif text-xs md:text-sm tracking-[0.15em]"
            style={{
              color: "hsl(38, 25%, 55%)",
              textShadow: "0 1px 8px rgba(0,0,0,0.8)",
            }}
          >
            d/o Shakeel Ashraf Khan
          </p>
        </div>
      </div>

      {/* Floating gold dust particles on top */}
      <div className="absolute inset-0 z-[3] pointer-events-none">
        <GoldParticles count={15} />
      </div>

      {/* Bottom cinematic fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 z-[5] pointer-events-none"
        style={{
          background: "linear-gradient(transparent, hsl(0, 30%, 6%))",
        }}
      />

      {/* Top cinematic fade */}
      <div
        className="absolute top-0 left-0 right-0 h-20 z-[5] pointer-events-none"
        style={{
          background: "linear-gradient(hsl(0, 30%, 6%), transparent)",
        }}
      />
    </section>
  )
}
