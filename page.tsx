"use client"

import { useState, useRef, useCallback } from "react"
import { Envelope } from "@/components/wedding/envelope"
import { BismillahNames } from "@/components/wedding/bismillah-names"
import { WeddingScene } from "@/components/wedding/wedding-scene"
import { ScratchReveal } from "@/components/wedding/scratch-reveal"
import { Countdown } from "@/components/wedding/countdown"
import { VenueDetails } from "@/components/wedding/venue-details"
import { ThankYou } from "@/components/wedding/thank-you"

export default function WeddingInvitation() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const handleEnvelopeOpen = useCallback(() => {
    setEnvelopeOpened(true)
    // Scroll to top of content after envelope opens
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "instant" })
    }
  }, [])

  return (
    <main className="relative w-full h-screen">
      {/* Envelope Layer */}
      {!envelopeOpened && (
        <div className="absolute inset-0 z-50">
          <Envelope onOpen={handleEnvelopeOpen} />
        </div>
      )}

      {/* Invitation Content */}
      <div
        ref={scrollContainerRef}
        className={`scroll-container transition-opacity duration-1000 ${
          envelopeOpened ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <BismillahNames />
        <WeddingScene />
        <ScratchReveal />
        <Countdown />
        <VenueDetails />
        <ThankYou />
      </div>
    </main>
  )
}
