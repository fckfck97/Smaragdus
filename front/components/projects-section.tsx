"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const experiences = [
  {
    title: "Minas de Esmeralda",
    category: "Aventura",
    description: "Descubre la magia del proceso de extracción de esmeraldas en las minas más famosas de Colombia.",
    image: "/experience-mines.jpg",
    large: true,
  },
  {
    title: "Lago Azul de Chivor",
    category: "Naturaleza",
    description: "Vistas panorámicas de las aguas cristalinas del embalse de Chivor.",
    image: "/experience-lake.jpg",
    large: false,
  },
  {
    title: "Senderos de Montaña",
    category: "Senderismo",
    description: "Explore las rutas más hermosas de Boyacá rodeado de naturaleza.",
    image: "/experience-hiking.jpg",
    large: false,
  },
  {
    title: "Spa y Bienestar",
    category: "Relax",
    description: "Renueva tu cuerpo y mente con nuestros tratamientos exclusivos.",
    image: "/experience-spa.jpg",
    large: false,
  },
]

function ExperienceCard({
  experience,
  aspectClass,
  delay = 0,
}: {
  experience: (typeof experiences)[0]
  aspectClass: string
  delay?: number
}) {
  const [hovered, setHovered] = useState(false)
  const { ref, isVisible } = useScrollReveal(0.08)

  return (
    <div
      ref={ref}
      className={`bg-background group cursor-pointer transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`overflow-hidden relative ${aspectClass}`}>
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          className={`object-cover transition-all duration-[800ms] ease-out ${
            hovered ? "scale-[1.04]" : "scale-100"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 md:p-8 flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div className="flex-1">
            <h3 className="text-lg md:text-xl font-light tracking-tight text-foreground mb-1.5">
              {experience.title}
            </h3>
            <p className="text-[11px] tracking-[0.1em] uppercase text-muted-foreground mb-3">
              {experience.category}
            </p>
            <p className="text-sm text-muted-foreground/70 font-light">{experience.description}</p>
          </div>
        </div>
        <ArrowUpRight
          className={`h-4 w-4 text-muted-foreground/40 transition-all duration-300 mt-1.5 flex-shrink-0 ml-4 ${
            hovered ? "translate-x-0.5 -translate-y-0.5 text-primary" : ""
          }`}
        />
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal(0.05)

  const [featured, ...rest] = experiences

  return (
    <section id="experiences" className="px-6 py-28 md:px-12 lg:px-20 md:py-36">
      <div
        ref={ref}
        className={`flex flex-col md:flex-row md:items-end justify-between mb-20 pb-6 border-b border-border transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-accent mb-3">Descubre</p>
          <h2 className="text-3xl md:text-[2.75rem] font-light tracking-tight text-foreground">
            Experiencias Únicas
          </h2>
        </div>
        <span className="text-[11px] tracking-[0.15em] text-muted-foreground/50 mt-4 md:mt-0">
          ({String(experiences.length).padStart(2, "0")}) Actividades
        </span>
      </div>

      {/* Featured card — full width */}
      <div className="mb-px bg-border">
        <ExperienceCard experience={featured} aspectClass="aspect-[16/7]" delay={0} />
      </div>

      {/* Remaining cards — 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
        {rest.map((exp, i) => (
          <ExperienceCard key={exp.title} experience={exp} aspectClass="aspect-[4/3]" delay={i * 100} />
        ))}
      </div>
    </section>
  )
}
