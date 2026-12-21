import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://smaragdushotel.com',
      lastModified: new Date(),
    },
  ]
}
