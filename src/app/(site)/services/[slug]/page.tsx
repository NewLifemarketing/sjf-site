import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DefaultCta, FaqList, JsonLd, PageHero, SectionHead } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { SERVICES, TESTIMONIALS, serviceBySlug } from '@/data/site'
import { breadcrumbLd, faqLd, meta, serviceLd } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = serviceBySlug(slug)
  if (!s) return {}
  return meta(`${s.name} in London, Ontario | Samantha Joe Fitness`, s.short, `/services/${s.slug}`, s.image)
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = serviceBySlug(slug)
  if (!s) notFound()
  const faqs = [...s.faqs, ...FAQ_GENERAL.filter((f) => !s.faqs.some((x) => x.q === f.q)).slice(0, 4)]
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4)
  const t = TESTIMONIALS[0]
  return (
    <>
      <PageHero eyebrow="Services" title={s.headline} intro={s.short} crumbs={[{ name: 'Services', href: '/services' }, { name: s.name }]} photo={s.image} photoPosition={s.pos}>
        <Link href={s.ctaHref} className="btn btn-primary">{s.cta}</Link>
        <Link href="/faq" className="btn btn-outline text-white">Read the FAQ</Link>
      </PageHero>
      <section className="py-16"><div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="prose-sjf">
          <h2>Who it’s for</h2><p>{s.who}</p>
          <h2>How it works</h2><p>{s.how}</p>
          <h2>What’s included</h2>
          <ul>{s.includes.map((x) => (<li key={x}>{x}</li>))}</ul>
          <h2>More ways to work with Sam</h2>
          <ul>{others.map((o) => (<li key={o.slug}><Link href={`/services/${o.slug}`}>{o.name}</Link>: {o.short}</li>))}<li><Link href="/challenge">12-Week Challenge</Link>: the New Year online challenge.</li></ul>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-40 lg:self-start">
          <div className="card p-6"><p className="eyebrow">Investment</p><p className="mt-2 font-display text-2xl font-bold">{s.price}</p><p className="mt-2 text-sm text-muted">{s.cadence}</p><Link href={s.ctaHref} className="btn btn-primary mt-4 w-full">{s.cta}</Link></div>
          <div className="card p-6"><p className="eyebrow">What you get</p><ul className="mt-3 space-y-2 text-sm">{s.includes.slice(0, 5).map((x) => (<li key={x} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-ember" aria-hidden />{x}</li>))}</ul></div>
          <div className="card p-6"><p className="eyebrow">Apply first</p><p className="mt-2 text-sm text-muted">Applying leads to a free 15 to 30 minute game plan call before you choose a package.</p></div>
        </aside>
      </div></section>
      <section className="bg-cream py-16"><div className="container-x">
        <SectionHead eyebrow="Proof" title="In their words" />
        <figure className="mt-6 max-w-3xl"><blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote><figcaption className="mt-3 text-muted"><strong className="text-ink">{t.name}</strong>, {t.role}</figcaption></figure>
      </div></section>
      <FaqList faqs={faqs} />
      <DefaultCta />
      <JsonLd data={[serviceLd(s.name, s.short, `/services/${s.slug}`), faqLd(faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path: `/services/${s.slug}` }])]} />
    </>
  )
}
