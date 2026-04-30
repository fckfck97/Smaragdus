'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const WHATSAPP_NUMBER = '+573001234567'

export function Hero() {
  const [visible, setVisible] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const startFromSecond1 = () => {
      video.currentTime = 1
    }

    const onSeeked = () => {
      video.play().catch(() => {})
      setVideoReady(true)
    }

    if (video.readyState >= 1) {
      startFromSecond1()
    } else {
      video.addEventListener('loadedmetadata', startFromSecond1, { once: true })
    }

    video.addEventListener('seeked', onSeeked, { once: true })

    return () => {
      video.removeEventListener('loadedmetadata', startFromSecond1)
      video.removeEventListener('seeked', onSeeked)
    }
  }, [])

  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  const getMinCheckOutDate = () => {
    if (!checkIn) return getTodayDate()
    const checkInDate = new Date(checkIn)
    const nextDay = new Date(checkInDate.getTime() + 24 * 60 * 60 * 1000)
    return nextDay.toISOString().split('T')[0]
  }

  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newCheckIn = e.target.value
    setCheckIn(newCheckIn)
    if (checkOut && checkOut <= newCheckIn) {
      setCheckOut('')
    }
  }

  const handleWhatsAppClick = () => {
    const reservationText = `Hola, me gustaría consultar disponibilidad en Smaragdus Hotel con los siguientes datos:\n\n📅 Check-in: ${checkIn || 'No especificado'}\n📅 Check-out: ${checkOut || 'No especificado'}\n👥 Huéspedes: ${guests || 'No especificado'}`
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(reservationText)}`
    window.open(whatsappURL, '_blank')
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background — imagen LCP con priority, video carga diferida */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            videoReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <Image
            src="/fachada_delantera.jpg"
            alt="Fachada del Smaragdus Hotel en Chivor, Boyacá"
            fill
            priority
            fetchPriority="high"
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <video
          ref={videoRef}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
          muted
          loop
          playsInline
          preload="none"
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 w-full">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <div
              className={`overflow-hidden mb-6 transition-all duration-1000 delay-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="text-accent font-light tracking-widest text-xs uppercase">
                Chivor — Boyacá — Colombia
              </p>
            </div>

            <div
              className={`transition-all duration-1000 delay-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.1] tracking-tight text-white text-balance mb-6">
                Lujo en el Corazón de Esmeraldas
              </h1>
              <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-md">
                Descubre un refugio de elegancia en Chivor. Donde las montañas de Boyacá se encuentran con el lujo y la naturaleza.
              </p>
            </div>

            <div
              className={`transition-all duration-1000 delay-1000 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Button className="bg-accent hover:bg-accent/90 text-white px-8 py-2">
                Explorar
              </Button>
            </div>
          </div>

          {/* Right: Booking Widget */}
          <div
            className={`transition-all duration-1000 delay-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20">
              <h3 className="text-white font-light text-xl mb-6">Consulta Disponibilidad</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white/70 text-sm block mb-2 font-light">Check-in</label>
                  <Input
                    type="date"
                    value={checkIn}
                    onChange={handleCheckInChange}
                    min={getTodayDate()}
                    className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-accent/50"
                  />
                </div>
                <div>
                  <label className="text-white/70 text-sm block mb-2 font-light">Check-out</label>
                  <Input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    min={getMinCheckOutDate()}
                    disabled={!checkIn}
                    className={`border-white/20 placeholder-white/50 focus:bg-white/20 focus:border-accent/50 ${
                      checkIn
                        ? 'bg-white/10 text-white'
                        : 'bg-white/5 text-white/40 cursor-not-allowed'
                    }`}
                  />
                </div>
                <div>
                  <label className="text-white/70 text-sm block mb-2 font-light">Huéspedes</label>
                  <Input
                    type="number"
                    placeholder="2"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-accent/50"
                  />
                </div>
                <Button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-accent hover:bg-accent/90 text-white mt-6 font-light"
                >
                  Consultar Disponibilidad
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
