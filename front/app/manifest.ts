import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Smaragdus Hotel',
    short_name: 'Smaragdus',
    description: 'Hotel boutique de lujo en Chivor, Boyacá, Colombia',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#5d4037',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
