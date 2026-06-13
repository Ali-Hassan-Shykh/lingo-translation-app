import type { MetadataRoute } from 'next'

const baseUrl = 'https://lingo-ai.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/login', '/pricing', '/translate', '/convert', '/history']
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }))
}
