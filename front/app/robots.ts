import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'CCBot', 'anthropic-ai', 'Claude-Web', 'PerplexityBot', 'OAI-SearchBot'],
        allow: '/',
      },
    ],
    sitemap: 'https://smaragdushotel.com/sitemap.xml',
  }
}
