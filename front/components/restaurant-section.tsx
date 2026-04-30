"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function RestaurantSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.1)
  const { ref: mainRef, isVisible: mainVisible } = useScrollReveal(0.08)
  const { ref: fachadaRef, isVisible: fachadaVisible } = useScrollReveal(0.08)

  return (
    <section id="restaurant" className="px-6 py-28 md:px-12 lg:px-20 md:py-36">
      {/* Header */}
      <div
        ref={headRef}
        className={`flex flex-col md:flex-row md:items-end justify-between mb-20 pb-6 border-b border-border transition-all duration-700 ${
          headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-accent mb-3">
            Gastronomía & Espacio
          </p>
        </div>
      </div>

      {/* Restaurant full-width image */}
      <div
        ref={mainRef}
        className={`mb-6 transition-all duration-1000 ${
          mainVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="overflow-hidden group relative aspect-[16/7]">
          <Image
            src="/restaurante.jpeg"
            alt="Restaurante gastronómico del Smaragdus Hotel, Chivor Boyacá"
            fill
            className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 90vw"
          />
        </div>
      </div>

      {/* Fachada — two images side by side */}
      <div
        ref={fachadaRef}
        className={`grid grid-cols-1 md:grid-cols-2 gap-3 transition-all duration-1000 delay-200 ${
          fachadaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="overflow-hidden group">
          <div className="relative aspect-[4/3]">
            <Image
              src="/fachada_delantera.jpg"
              alt="Fachada delantera del Smaragdus Hotel en Chivor, Boyacá"
              fill
              className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mt-3 font-light">
            Vista Delantera
          </p>
        </div>
        <div className="overflow-hidden group">
          <div className="relative aspect-[4/3]">
            <Image
              src="/fachada_trasera.jpeg"
              alt="Fachada trasera del Smaragdus Hotel con vistas a la montaña, Boyacá"
              fill
              className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mt-3 font-light">
            Vista Trasera
          </p>
        </div>
      </div>
    </section>
  )
}
