"use client"

import { ArrowUpRight } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

// ← REEMPLAZAR con número real antes de desplegar a producción
const PHONE_DISPLAY = '+57 (8) XXXX-XXXX'
const PHONE_HREF = 'tel:+578XXXXXXXX'

export function ContactSection() {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal(0.15)
  const { ref: bodyRef, isVisible: bodyVisible } = useScrollReveal(0.1)

  return (
    <section id="contact" className="px-6 py-28 md:px-12 lg:px-20 md:py-36 bg-primary text-background">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28">
        <div
          ref={headRef}
          className={`transition-all duration-1000 ${
            headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-accent mb-8 font-light">
            Contactanos
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-light leading-[1.15] tracking-tight text-balance">
            Planea tu próxima{" "}<br />
            experiencia
          </h2>
          <div className="mt-10">
            <a
              href="mailto:reservas@smaragdushotel.com"
              className="group inline-flex items-center gap-3 text-sm tracking-wide text-background/70 hover:text-background transition-colors duration-500"
            >
              <span className="border-b border-background/30 pb-0.5 group-hover:border-background/70 transition-colors duration-500 font-light">
                reservas@smaragdushotel.com
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </a>
          </div>
        </div>

        <div
          ref={bodyRef}
          className={`flex flex-col justify-end transition-all duration-1000 delay-200 ${
            bodyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-background/50 mb-5 font-light">
                Ubicación Principal
              </p>
              <p className="text-sm leading-[1.75] text-background/70 font-light">
                Calle Principal s/n<br />
                Chivor, Boyacá<br />
                Colombia
              </p>
              <a
                href={PHONE_HREF}
                className="text-sm text-background/70 mt-4 font-light block hover:text-background transition-colors duration-300"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-background/50 mb-5 font-light">
                Redes Sociales
              </p>
              <p className="text-sm text-background/70 font-light">
                <a
                  href="https://www.instagram.com/smaragdushotel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-background transition-colors duration-300"
                >
                  Instagram
                </a>
                <br />
                @smaragdushotel
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
