import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { WhatsAppButton } from '@/components/whatsapp-button'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Smaragdus Hotel — Lujo en Chivor, Boyacá',
  description: 'Refugio de elegancia en Chivor, Boyacá, Colombia. Descubre experiencias únicas en el corazón de las minas de esmeralda. Habitaciones de lujo con vistas panorámicas.',
}

export const viewport: Viewport = {
  themeColor: '#5d4037',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased bg-background">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
