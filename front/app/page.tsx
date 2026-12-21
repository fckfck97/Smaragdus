import type { Metadata } from 'next'
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { ProjectsSection } from "@/components/projects-section"
import { StudioSection } from "@/components/studio-section"
import { EditorialBreak } from "@/components/editorial-break"
import { RestaurantSection } from "@/components/restaurant-section"
import { ApproachSection } from "@/components/approach-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: 'Smaragdus Hotel | Hotel de Lujo en Chivor, Boyacá',
  description:
    'Hotel de lujo en Chivor, Boyacá. 45 habitaciones y 8 suites premium con vistas a la montaña, experiencias en mina de esmeraldas, restaurante gastronómico y spa. Reserva directa disponible.',
  alternates: {
    canonical: 'https://smaragdushotel.com',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Dónde está ubicado el Smaragdus Hotel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El Smaragdus Hotel está ubicado en Chivor, Boyacá, Colombia, en el corazón de la región productora de esmeraldas más importante del mundo. Acceso directo a las minas de esmeralda y al Lago Azul de Chivor.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuántas habitaciones tiene el Smaragdus Hotel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El Smaragdus Hotel cuenta con 45 habitaciones en total, incluyendo 8 suites premium. Los tipos de habitación disponibles son: Suite King Size, King Size Vista y Habitación Doble.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es el horario de check-in y check-out?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El check-in es a partir de las 15:00 y el check-out hasta las 12:00. Para llegadas anticipadas o salidas tardías, contáctenos con anticipación a reservas@smaragdushotel.com.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo llego al Smaragdus Hotel desde Bogotá?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PENDIENTE — completar con instrucciones reales de ruta desde Bogotá, tiempo estimado de viaje y opciones de transporte.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El hotel tiene restaurante?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, el Smaragdus Hotel cuenta con restaurante gastronómico que ofrece cocina de la región de Boyacá con ingredientes locales. PENDIENTE — completar con horarios y descripción del chef.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué experiencias ofrece el hotel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El hotel ofrece tours a las minas de esmeralda de Chivor, recorridos al Lago Azul de Chivor, senderos de montaña en Boyacá, tratamientos de spa y bienestar. Todas las experiencias pueden coordinarse directamente con recepción.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo hago una reserva?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Puedes consultar disponibilidad y hacer tu reserva directamente a través del formulario en nuestra página web, enviando un mensaje por WhatsApp o escribiendo a reservas@smaragdushotel.com.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la política de cancelación?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PENDIENTE — completar con política real de cancelación y plazos del hotel.',
      },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main>
        <Navigation />
        <Hero />
        <ProjectsSection />
        <EditorialBreak />
        <StudioSection />
        <RestaurantSection />
        <ApproachSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}
