import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'
import { AREAS } from '@/data/areas'
import { POSTS } from '@/data/blog'
import { SERVICES, SITE_URL } from '@/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const top = ['', '/services', '/challenge', '/about', '/about/team', '/about/credentials', '/about/philosophy', '/about/studio', '/results', '/blog', '/service-areas', '/faq', '/apply', '/contact', '/privacy', '/terms', '/site-map']
  return [
    ...top.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, priority: p === '' ? 1 : 0.8 })),
    ...SERVICES.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: now, priority: 0.9 })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.7 })),
    ...AREAS.map((a) => ({ url: `${SITE_URL}/service-areas/${a.slug}`, lastModified: now, priority: 0.6 })),
  ]
}
