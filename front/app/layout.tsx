import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { WhatsAppButton } from '@/components/whatsapp-button'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL('https://smaragdushotel.com'),
  title: {
    default: 'Smaragdus Hotel | Lujo en Chivor, Boyacá, Colombia',
    template: '%s | Smaragdus Hotel',
  },
  description: 'Hotel de lujo en Chivor, Boyacá, Colombia. 45 habitaciones con vistas a la montaña, experiencias en mina de esmeraldas, restaurante y bienestar. Abierto desde 2024.',
  alternates: {
    canonical: 'https://smaragdushotel.com',
  },
  openGraph: {
    title: 'Smaragdus Hotel — Refugio de Elegancia en Boyacá',
    description: 'Hotel boutique de lujo en Chivor, Boyacá. 45 habitaciones con vistas a la montaña, experiencias de esmeraldas, restaurante y spa. Abierto desde 2024.',
    url: 'https://smaragdushotel.com',
    siteName: 'Smaragdus Hotel',
    images: [
      {
        url: '/fachada_delantera.jpg',
        width: 1200,
        height: 630,
        alt: 'Fachada del Smaragdus Hotel en Chivor, Boyacá, Colombia',
      },
    ],
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smaragdus Hotel | Chivor, Boyacá',
    description: 'Hotel boutique de lujo en Chivor, Boyacá. 45 habitaciones, vistas a la montaña, experiencias de esmeraldas.',
    images: ['/fachada_delantera.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#5d4037',
  width: 'device-width',
  initialScale: 1,
}

const hotelSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Smaragdus Hotel',
  description:
    'Refugio de elegancia en Chivor, Boyacá, Colombia. Hotel boutique de lujo abierto en 2024 con 45 habitaciones y 8 suites premium, vistas panorámicas a la montaña, experiencias en mina de esmeraldas, restaurante y bienestar.',
  url: 'https://smaragdushotel.com',
  telephone: 'PENDIENTE',
  email: 'reservas@smaragdushotel.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Calle Principal s/n',
    addressLocality: 'Chivor',
    addressRegion: 'Boyacá',
    addressCountry: 'CO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 4.9167,
    longitude: -73.0167,
  },
  starRating: {
    '@type': 'Rating',
    ratingValue: '5',
  },
  priceRange: '$$$$',
  image: [
    'https://smaragdushotel.com/fachada_delantera.jpg',
    'https://smaragdushotel.com/fachada_trasera.jpeg',
    'https://smaragdushotel.com/restaurante.jpeg',
  ],
  numberOfRooms: 45,
  checkinTime: 'T15:00',
  checkoutTime: 'T12:00',
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Restaurante', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Spa y Bienestar', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Wi-Fi gratuito', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Vistas panorámicas a la montaña', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Tours mina de esmeraldas', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Senderos de montaña', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Lago Azul de Chivor', value: true },
  ],
  hasMap: 'https://maps.google.com/?q=Chivor+Boyaca+Colombia',
  sameAs: [
    'https://www.instagram.com/smaragdushotel/',
  ],
  openingDate: '2024-01-01',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
        />
      </head>
      <body className="font-sans antialiased bg-background">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
