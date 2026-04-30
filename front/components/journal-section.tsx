"use client"

import { ArrowUpRight } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const testimonials = [
  {
    date: "Abril 2024",
    title: "Una experiencia transformadora en Smaragdus",
    tag: "Testimonio",
  },
  {
    date: "Marzo 2024",
    title: "Descubriendo la belleza de Chivor con el equipo del hotel",
    tag: "Reseña",
  },
  {
    date: "Febrero 2024",
    title: "Lujo y naturaleza en perfecta armonía",
    tag: "Artículo",
  },
  {
    date: "Enero 2024",
    title: "Las minas de esmeralda desde una nueva perspectiva",
    tag: "Blog",
  },
]

function TestimonialEntry({ entry, index }: { entry: typeof testimonials[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal<HTMLAnchorElement>(0.1)

  return (
    <a
      ref={ref}
      href="#"
      className={`group flex items-start md:items-center justify-between py-7 md:py-8 gap-6 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-10 flex-1">
        <span className="text-[11px] tracking-[0.15em] text-muted-foreground/50 shrink-0 w-24 tabular-nums font-light">
          {entry.date}
        </span>
        <h3 className="text-base md:text-lg font-light tracking-tight text-foreground group-hover:text-muted-foreground transition-colors duration-300">
          {entry.title}
        </h3>
      </div>
      <div className="flex items-center gap-5 shrink-0">
        <span className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground/40 hidden md:block font-light">
          {entry.tag}
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/30 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
      </div>
    </a>
  )
}

export function JournalSection() {
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="journal" className="px-6 py-28 md:px-12 lg:px-20 md:py-36">
      <div
        ref={ref}
        className={`mb-20 pb-6 border-b border-border transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-accent mb-3 font-light">
          Testimonios
        </p>
        <h2 className="text-3xl md:text-[2.75rem] font-light tracking-tight text-foreground">
          Historias
        </h2>
      </div>

      <div className="divide-y divide-border">
        {testimonials.map((entry, index) => (
          <TestimonialEntry key={entry.title} entry={entry} index={index} />
        ))}
      </div>
    </section>
  )
}
