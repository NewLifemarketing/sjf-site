import type { Metadata } from 'next'
import { ADDRESS, BRAND, EMAIL, OWNER, PHONE, SITE_URL } from '@/data/site'

export function meta(title: string, description: string, path: string, image = '/images/sam-portrait.jpg'): Metadata {
  const url = `${SITE_URL}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: BRAND, type: 'website', locale: 'en_CA', images: [{ url: `${SITE_URL}${image}` }] },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export const orgLd = () => ({
  '@context': 'https://schema.org',
  '@type': ['HealthClub', 'ProfessionalService'],
  '@id': `${SITE_URL}#business`,
  name: BRAND,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-white.png`,
  image: `${SITE_URL}/images/sam-portrait.jpg`,
  email: EMAIL,
  telephone: PHONE,
  description: 'Personal training, online coaching, hybrid coaching, 12-week challenges, nutrition coaching and fascial stretch therapy for women and men in London, Ontario and online.',
  address: { '@type': 'PostalAddress', streetAddress: ADDRESS.split(',')[0], addressLocality: 'London', addressRegion: 'ON', addressCountry: 'CA' },
  founder: { '@type': 'Person', name: OWNER, jobTitle: 'Founder & Head Coach' },
  areaServed: ['London', 'Komoka', 'Arva', 'Ontario', 'Canada'],
})

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
})

export const articleLd = (p: { title: string; excerpt: string; date: string; image: string; author: string; slug: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: p.title,
  description: p.excerpt,
  datePublished: p.date,
  dateModified: p.date,
  image: `${SITE_URL}${p.image}`,
  author: { '@type': 'Person', name: p.author },
  publisher: { '@type': 'Organization', name: BRAND, logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo-white.png` } },
  mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
})

export const serviceLd = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${SITE_URL}${path}`,
  provider: { '@id': `${SITE_URL}#business` },
  areaServed: { '@type': 'Country', name: 'Canada' },
})
