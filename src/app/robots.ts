import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'
import { SITE_URL } from '@/data/site'
import { NO_INDEX } from '@/lib/indexing'

export default function robots(): MetadataRoute.Robots {
  if (NO_INDEX) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
}
