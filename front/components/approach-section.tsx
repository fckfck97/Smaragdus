"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const features = [
  {
    number: "01",
    title: "Ubicación Única",
    description:
      "En el corazón de Chivor con acceso directo a las históricas minas de esmeralda y vistas espectaculares de Boyacá.",
  },
  {
    number: "02",
    title: "Diseño Elegante",
    description:
      "Habitaciones modernas con acabados premium, grandes ventanales y todas las comodidades que necesitas.",
  },
  {
    number: "03",
    title: "Experiencias Auténticas",
    description:
      "Tours de minas, senderos de montaña, lago azul y spa. Conecta con la naturaleza y la cultura local.",
  },
  {
    number: "04",
    title: "Servicio 24/7",
    description:
      "Equipo dedicado para hacer tu estancia memorable con atención personalizada en cada detalle.",
  },
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.15)

  return (
    <div
      ref={ref}
      className={`bg-background p-8 md:p-12 group transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
    >
      <div className="flex items-start justify-between mb-10">
        <span className="text-[11px] tracking-[0.15em] text-accent/60 font-light">
          ({feature.number})
        </span>
      </div>
      <h3 className="text-xl md:text-2xl font-light tracking-tight text-foreground mb-5 group-hover:translate-x-1 transition-transform duration-500">
        {feature.title}
      </h3>
      <div className="w-8 h-px bg-border mb-5 group-hover:w-12 transition-all duration-500" />
      <p className="text-sm leading-[1.75] text-muted-foreground max-w-sm font-light">
        {feature.description}
      </p>
    </div>
  )
}

export function ApproachSection() {
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="features" className="px-6 py-28 md:px-12 lg:px-20 md:py-36">
      <div
        ref={ref}
        className={`mb-20 pb-6 border-b border-border transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-accent mb-3 font-light">
          Por Qué Elegir
        </p>
        <h2 className="text-3xl md:text-[2.75rem] font-light tracking-tight text-foreground">
          Smaragdus Hotel
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
        {features.map((feature, index) => (
          <FeatureCard key={feature.number} feature={feature} index={index} />
        ))}
      </div>
    </section>
  )
}
