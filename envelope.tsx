"use client"

import { useState, useCallback } from "react"

interface EnvelopeProps {
  onOpen: () => void
}

function FloralPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.06]"
      viewBox="0 0 400 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="floralPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <circle cx="50" cy="50" r="20" fill="none" stroke="hsl(38, 55%, 58%)" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="hsl(38, 55%, 58%)" strokeWidth="0.3" />
          <path d="M50 20 Q65 40 50 50 Q35 40 50 20" fill="none" stroke="hsl(38, 55%, 58%)" strokeWidth="0.4" />
          <path d="M50 80 Q65 60 50 50 Q35 60 50 80" fill="none" stroke="hsl(38, 55%, 58%)" strokeWidth="0.4" />
          <path d="M20 50 Q40 35 50 50 Q40 65 20 50" fill="none" stroke="hsl(38, 55%, 58%)" strokeWidth="0.4" />
          <path d="M80 50 Q60 35 50 50 Q60 65 80 50" fill="none" stroke="hsl(38, 55%, 58%)" strokeWidth="0.4" />
          <circle cx="50" cy="50" r="5" fill="none" stroke="hsl(38, 55%, 58%)" strokeWidth="0.3" />
        </pattern>
      </defs>
      <rect width="400" height="600" fill="url(#floralPattern)" />
    </svg>
  )
}

function GoldBorder() {
  return (
    <div className="absolute inset-3 border border-gold/20 rounded-sm pointer-events-none" aria-hidden="true">
      <div className="absolute inset-1 border border-gold/10 rounded-sm" />
      {/* Corner ornaments */}
      {[
        "top-0 left-0 -translate-x-px -translate-y-px",
        "top-0 right-0 translate-x-px -translate-y-px rotate-90",
        "bottom-0 left-0 -translate-x-px translate-y-px -rotate-90",
        "bottom-0 right-0 translate-x-px translate-y-px rotate-180",
      ].map((pos, i) => (
        <svg
          key={i}
          className={`absolute ${pos} w-6 h-6 text-gold/30`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        >
          <path d="M2 2 L2 12 Q2 8 6 6 Q10 4 12 2 Z" />
          <path d="M4 4 L4 10 Q4 7 7 6 Q9 5 10 4" fill="none" />
        </svg>
      ))}
    </div>
  )
}

function WaxSeal({ onTap, isPressed }: { onTap: () => void; isPressed: boolean }) {
  return (
    <button
      onClick={onTap}
      className="relative group cursor-pointer focus:outline-none"
      aria-label="Open the wedding invitation"
    >
      {/* Outer shadow */}
      <div className="absolute inset-0 rounded-full bg-black/30 blur-xl translate-y-2 scale-95" />

      {/* Seal base */}
      <div
        className={`relative w-28 h-28 md:w-32 md:h-32 rounded-full transition-transform duration-500 ease-out ${
          isPressed ? "scale-90" : "scale-100 group-hover:scale-[1.03]"
        }`}
        style={{
          background: `radial-gradient(ellipse at 35% 30%, hsl(38, 60%, 55%) 0%, hsl(38, 50%, 42%) 40%, hsl(38, 40%, 32%) 70%, hsl(35, 35%, 25%) 100%)`,
          boxShadow: `
            inset 0 2px 8px rgba(255,220,150,0.3),
            inset 0 -3px 8px rgba(0,0,0,0.3),
            0 4px 16px rgba(0,0,0,0.4),
            0 8px 32px rgba(0,0,0,0.2)
          `,
        }}
      >
        {/* Highlight reflection */}
        <div
          className="absolute top-2 left-6 w-12 h-6 rounded-full opacity-25"
          style={{
            background: "radial-gradient(ellipse, rgba(255,230,170,0.6) 0%, transparent 70%)",
          }}
        />

        {/* Monogram */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span
              className="font-serif text-2xl md:text-3xl tracking-widest"
              style={{
                color: "hsl(35, 30%, 18%)",
                textShadow: "0 1px 0 rgba(255,220,150,0.3)",
              }}
            >
              U
            </span>
            <span
              className="font-serif text-lg md:text-xl mx-1"
              style={{
                color: "hsl(35, 30%, 18%)",
                textShadow: "0 1px 0 rgba(255,220,150,0.3)",
              }}
            >
              {"&"}
            </span>
            <span
              className="font-serif text-2xl md:text-3xl tracking-widest"
              style={{
                color: "hsl(35, 30%, 18%)",
                textShadow: "0 1px 0 rgba(255,220,150,0.3)",
              }}
            >
              U
            </span>
          </div>
        </div>

        {/* Embossed ring */}
        <div
          className="absolute inset-3 rounded-full border"
          style={{
            borderColor: "rgba(100,70,30,0.4)",
            boxShadow: "inset 0 1px 0 rgba(255,220,150,0.15)",
          }}
        />
        <div
          className="absolute inset-5 rounded-full border"
          style={{
            borderColor: "rgba(100,70,30,0.25)",
          }}
        />
      </div>

      {/* Pulse animation ring */}
      <div
        className={`absolute inset-0 rounded-full border border-gold/20 animate-pulse-glow ${
          isPressed ? "opacity-0" : ""
        }`}
        style={{ transform: "scale(1.15)" }}
      />
    </button>
  )
}

export function Envelope({ onOpen }: EnvelopeProps) {
  const [isPressed, setIsPressed] = useState(false)
  const [isOpening, setIsOpening] = useState(false)

  const handleTap = useCallback(() => {
    if (isOpening) return
    setIsPressed(true)

    setTimeout(() => {
      setIsOpening(true)
    }, 500)

    setTimeout(() => {
      onOpen()
    }, 2200)
  }, [isOpening, onOpen])

  return (
    <section
      className={`snap-section relative flex items-center justify-center overflow-hidden transition-opacity duration-1000 ${
        isOpening ? "opacity-0" : "opacity-100"
      }`}
      style={{ background: "hsl(0, 40%, 18%)" }}
    >
      {/* Paper grain texture */}
      <div className="absolute inset-0 paper-texture" />

      {/* Floral pattern */}
      <FloralPattern />

      {/* Gold border */}
      <GoldBorder />

      {/* Triangular envelope flap */}
      <div
        className="absolute top-0 left-0 right-0 origin-top"
        style={{
          height: "35vh",
          background: "linear-gradient(180deg, hsl(0, 42%, 15%) 0%, hsl(0, 40%, 18%) 100%)",
          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          transformStyle: "preserve-3d",
          transition: "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: isOpening ? "rotateX(180deg)" : "rotateX(0deg)",
          boxShadow: isOpening ? "none" : "0 4px 20px rgba(0,0,0,0.3)",
          zIndex: isOpening ? 0 : 10,
        }}
      >
        <div className="absolute inset-0 opacity-[0.04]">
          <FloralPattern />
        </div>
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(38, 45%, 50%), transparent)" }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-20 flex flex-col items-center gap-8">
        <WaxSeal onTap={handleTap} isPressed={isPressed} />

        {/* Invitation text below seal */}
        <p
          className="font-script text-lg md:text-xl tracking-wide text-center px-8"
          style={{
            color: "hsl(38, 40%, 58%)",
            textShadow: "0 1px 2px rgba(0,0,0,0.3)",
            opacity: 0.75,
          }}
        >
          We warmly invite you to celebrate with us.
        </p>

        {/* Tap hint */}
        {!isPressed && (
          <p
            className="text-xs tracking-[0.3em] uppercase animate-pulse-glow"
            style={{ color: "hsl(38, 30%, 45%)" }}
          >
            Tap the seal to open
          </p>
        )}
      </div>
    </section>
  )
}
