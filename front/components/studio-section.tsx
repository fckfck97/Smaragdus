"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const stats = [
  { value: "45", label: "Habitaciones Lujosas" },
  { value: "8", label: "Suites Premium" },
  { value: "2024", label: "Año de Apertura" },
]

export function StudioSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.15)
  const { ref: bodyRef, isVisible: bodyVisible } = useScrollReveal(0.1)

  return (
    <section id="accommodations" className="px-6 py-28 md:px-12 lg:px-20 md:py-36 bg-primary text-background">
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
    </section>
  )
}
