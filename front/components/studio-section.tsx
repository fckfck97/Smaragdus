"use client"

import { useState } from "react"
import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const stats = [
  { value: "45", label: "Habitaciones Lujosas" },
  { value: "8", label: "Suites Premium" },
  { value: "2024", label: "Año de Apertura" },
]

const roomImages = [
  { src: "/habitaciones/kingsize.jpeg", label: "Suite King Size" },
  { src: "/habitaciones/kingsize2.jpeg", label: "King Size Vista" },
  { src: "/habitaciones/doble.jpeg", label: "Habitación Doble" },
  { src: "/habitaciones/baño.jpeg", label: "Baño Premium" },
  { src: "/habitaciones/minibar.jpeg", label: "Minibar" },
]

export function StudioSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.15)
  const { ref: bodyRef, isVisible: bodyVisible } = useScrollReveal(0.1)
  const { ref: galleryRef, isVisible: galleryVisible } = useScrollReveal(0.05)
  const [active, setActive] = useState(0)

  return (
    <section id="accommodations" className="bg-primary text-background">
      {/* Text + Stats */}
      <div className="px-6 py-28 md:px-12 lg:px-20 md:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28">
          <div
            ref={headRef}
            className={`transition-all duration-1000 ${
              headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-[11px] tracking-[0.3em] uppercase text-accent mb-8">
              Nuestras Habitaciones
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-light leading-[1.15] tracking-tight text-balance">
              Diseñadas para tu comodidad y bienestar
            </h2>
          </div>

          <div
            ref={bodyRef}
            className={`flex flex-col justify-end gap-10 transition-all duration-1000 delay-200 ${
              bodyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex flex-col gap-6 max-w-lg">
              <p className="text-sm leading-[1.75] text-background/75 font-light">
                Cada habitación en Smaragdus Hotel ha sido cuidadosamente diseñada con minimalismo elegante
                y comodidad moderna. Las vistas panorámicas de las montañas de Boyacá crean el ambiente perfecto
                para relajarse.
              </p>
              <p className="text-sm leading-[1.75] text-background/75 font-light">
                Desde Suite Esmeralda hasta habitaciones Deluxe, cada espacio ofrece los más altos estándares
                de confort, con acabados en materiales naturales y tecnología de punta.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-background/10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl md:text-4xl font-light text-background tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[11px] tracking-[0.1em] uppercase text-background/50 mt-2 font-light">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Room Gallery */}
      <div
        ref={galleryRef}
        className={`px-6 pb-28 md:px-12 lg:px-20 md:pb-36 transition-all duration-1000 ${
          galleryVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Main image */}
        <div className="overflow-hidden mb-3 relative aspect-[16/7]">
          <Image
            src={roomImages[active].src}
            alt={roomImages[active].label}
            fill
            className="object-cover transition-all duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, 90vw"
          />
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-5 gap-3">
          {roomImages.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className={`overflow-hidden group relative transition-all duration-300 ${
                active === i ? "ring-2 ring-accent ring-offset-2 ring-offset-primary" : "opacity-60 hover:opacity-100"
              }`}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 20vw, 15vw"
                />
              </div>
              <div className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${active === i ? "opacity-0" : "opacity-0 group-hover:opacity-0"}`} />
            </button>
          ))}
        </div>

        {/* Label */}
        <p className="text-[11px] tracking-[0.25em] uppercase text-background/40 mt-4 font-light">
          {roomImages[active].label}
        </p>
      </div>
    </section>
  )
}
