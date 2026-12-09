import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { AREAS, areaBySlug, nearby } from '@/data/areas'
import { SERVICES } from '@/data/site'
import { breadcrumbLd, faqLd, meta, serviceLd } from '@/lib/seo'
import { BookButton } from '@/components/BookButton'

export const dynamicParams = false
export function generateStaticParams() { return AREAS.map((a) => ({ slug: a.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const a = areaBySlug(slug)
  if (!a) return {}
  return meta(`Personal Trainer & Online Fitness Coach in ${a.name}, Ontario | Samantha Joe Fitness`, `Personal training and fitness coaching for ${a.name}, ${a.region}. In-person at DeMelo Fitness in London and online coaching with Samantha Joe.`, `/service-areas/${a.slug}`)
}

export default async function Area({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = areaBySlug(slug)
  if (!a) notFound()
  const near = nearby(a)
  const inPerson = a.mode === 'in-person'
  const isLondon = a.slug === 'london'
  const faqs = [
    { q: `Is there a personal trainer in ${a.name}?`, a: inPerson ? `Yes. Samantha Joe Fitness trains clients in ${a.name} and the London area in person at DeMelo Fitness, 275 Colborne Street, London, and online.` : `Yes. Samantha Joe coaches clients in ${a.name} online through online coaching and the 12-week challenge, and can see you in person if you visit London.` },
    { q: `Can I train in person if I live in ${a.name}?`, a: isLondon ? 'Yes. Sessions are at DeMelo Fitness on Colborne Street, downtown London.' : inPerson ? `${a.name} is about ${a.km} km from DeMelo Fitness in London. Many clients combine in-person sessions with online check-ins, or choose hybrid coaching.` : `In-person sessions are in London, about ${a.km} km from ${a.name}. Most ${a.name} clients coach online.` },
    { q: `How does online coaching work from ${a.name}?`, a: 'You train on your own with Sam’s program, get a lesson every Monday, check in weekly for personal voice note feedback and have a monthly 1:1 video call.' },
    { q: 'How do I get started?', a: 'Apply on the website. Sam will reach out for a free 15 to 30 minute game plan call.' },
  ]
  return (
    <>
      <PageHero photo="/images/sam-demelo.jpg" photoPosition="center 28%" eyebrow={`${a.region} · ${inPerson ? 'In-person & online' : 'Online coaching'}`} title={`Personal training & coaching in ${a.name}`} intro={`${a.note} People in ${a.name} train with Samantha Joe ${inPerson ? 'in person and online' : 'online'}.`} crumbs={[{ name: 'Service areas', href: '/service-areas' }, { name: a.name }]}>
        <BookButton />
        <Link href="/results" className="btn btn-outline text-white">See results</Link>
      </PageHero>
      <section className="sec-panel"><div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="prose-sjf">
          <h2>A fitness coach for {a.name}</h2>
          <p>{isLondon ? 'Samantha Joe Fitness is based at DeMelo Fitness on Colborne Street in London, a private studio that is never crowded.' : inPerson ? `${a.name} is about ${a.km} km from DeMelo Fitness in London, which makes in-person training practical alongside online support.` : `${a.name} is about ${a.km} km from London. Online coaching removes the distance: the same program, nutrition plan, lessons and accountability from wherever you train.`} Whether you are starting your first strength program or returning after a break, SJF gives people in {a.region} structure, support and a coach who teaches you the why.</p>
          <h2>Ways to train with Sam from {a.name}</h2>
          <ul>{SERVICES.filter((s) => inPerson || !['personal-training', 'partner-training', 'hybrid-coaching', 'workshops'].includes(s.slug)).map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link>: {s.short}</li>))}<li><Link href="/challenge">12-Week Challenge</Link>: the New Year online challenge for men and women.</li></ul>
          <h2>Why people in {a.name} choose SJF</h2>
          <ul><li>15+ years in the gym and 10+ years coaching</li><li>ISSA Certified Personal Trainer</li><li>Custom programs and nutrition plans written by Sam, built around foods you enjoy</li><li>Coaching with weekly lessons, check-ins and a community</li></ul>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-40 lg:self-start">
          <div className="card p-6"><p className="eyebrow">Start here</p><p className="mt-2 text-muted">Free 15 to 30 minute game plan call for people in {a.name}.</p><BookButton className="mt-4 w-full" /></div>
          <div className="card p-6"><p className="eyebrow">What you get</p><ul className="mt-3 space-y-2 text-sm">{['Training program built for you', 'Nutrition plan from foods you love', 'Weekly check-ins with voice note feedback', 'Private SJF client community'].map((x) => (<li key={x} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-ember" aria-hidden />{x}</li>))}</ul></div>
          <div className="card p-6"><p className="eyebrow">Nearby areas</p><ul className="mt-3 space-y-2">{near.map((n) => (<li key={n.slug}><Link href={`/service-areas/${n.slug}`} className="font-semibold hover:text-ember">{n.name}</Link></li>))}</ul></div>
        </aside>
      </div></section>
      <FaqList faqs={faqs} />
      <DefaultCta />
      <JsonLd data={[serviceLd(`Personal training and coaching in ${a.name}`, a.note, `/service-areas/${a.slug}`), faqLd(faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Service areas', path: '/service-areas' }, { name: a.name, path: `/service-areas/${a.slug}` }])]} />
    </>
  )
}
