"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function EditorialBreak() {
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal(0.15)
  const { ref: quoteRef, isVisible: quoteVisible } = useScrollReveal(0.2)

  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        <div
          ref={imgRef}
          className={`lg:col-span-7 overflow-hidden transition-all duration-1000 ${
            imgVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative aspect-[16/10] overflow-hidden group">
            <Image
              src="/location-hero.jpg"
              alt="Vistas panorámicas de Chivor, Boyacá desde el Smaragdus Hotel"
              fill
              className="object-cover group-hover:scale-105 transition-all duration-1000"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>
        </div>
        <div
          ref={quoteRef}
          className={`lg:col-span-4 lg:col-start-9 transition-all duration-1000 delay-200 ${
            quoteVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="w-10 h-px bg-accent mb-8" />
          <blockquote
            cite="https://smaragdushotel.com"
            className="text-xl md:text-2xl lg:text-[1.65rem] font-light leading-[1.35] tracking-tight text-foreground text-balance"
          >
            {'"'}Donde la naturaleza se encuentra con el lujo, y cada momento se convierte en un recuerdo eterno.{'"'}
          </blockquote>
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground mt-8 font-light">
            Smaragdus Hotel
          </p>
        </div>
      </div>
    </section>
  )
}
