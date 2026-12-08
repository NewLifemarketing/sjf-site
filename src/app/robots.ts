import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/site'

export default function robots(): MetadataRoute.Robots {
  if (process.env.NOINDEX === '1') return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
}
