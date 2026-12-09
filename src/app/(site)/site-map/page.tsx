import Link from 'next/link'
import { PageHero } from '@/components/ui'
import { AREAS } from '@/data/areas'
import { POSTS } from '@/data/blog'
import { SERVICES } from '@/data/site'
import { meta } from '@/lib/seo'

export const metadata = meta('Site Map | Samantha Joe Fitness', 'Every page on the Samantha Joe Fitness website.', '/site-map')

export default function SiteMap() {
  const cols: [string, { l: string; h: string }[]][] = [
    ['Main', [{ l: 'Home', h: '/' }, { l: 'Services', h: '/services' }, { l: '12-Week Challenge', h: '/challenge' }, { l: 'Apply', h: '/apply' }, { l: 'Contact', h: '/contact' }, { l: 'FAQ', h: '/faq' }, { l: 'Results', h: '/results' }]],
    ['Services', SERVICES.map((s) => ({ l: s.name, h: `/services/${s.slug}` }))],
    ['About', [{ l: 'Meet Samantha', h: '/about' }, { l: 'The Team', h: '/about/team' }, { l: 'Credentials', h: '/about/credentials' }, { l: 'Philosophy', h: '/about/philosophy' }, { l: 'The Studio', h: '/about/studio' }]],
    ['Blog', [{ l: 'All posts', h: '/blog' }, ...POSTS.map((p) => ({ l: p.title, h: `/blog/${p.slug}` }))]],
    ['Service areas', [{ l: 'All areas', h: '/service-areas' }, ...AREAS.map((a) => ({ l: a.name, h: `/service-areas/${a.slug}` }))]],
  ]
  return (
    <>
      <PageHero photo="/images/sam-demelo.jpg" photoPosition="center 28%" title="Site map" eyebrow="Everything" crumbs={[{ name: 'Site Map' }]} />
      <section className="sec-panel"><div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cols.map(([t, links]) => (<nav key={t} aria-label={t}><p className="eyebrow">{t}</p><ul className="mt-3 space-y-2 text-sm">{links.map((l) => (<li key={l.h}><Link href={l.h} className="hover:text-ember">{l.l}</Link></li>))}</ul></nav>))}
      </div></section>
    </>
  )
}
