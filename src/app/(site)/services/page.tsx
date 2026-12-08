import Image from 'next/image'
import Link from 'next/link'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { CHALLENGE_NAME, SERVICES } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Personal Training, Online Coaching & FST in London, Ontario | Samantha Joe Fitness', 'In-person personal training in London, online coaching, hybrid coaching, partner training, nutrition coaching, fascial stretch therapy and 12-week challenges with Samantha Joe.', '/services')

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Coaching built around your life" intro="Train in person at DeMelo Fitness in London, coach online from anywhere, or do both. Every program and nutrition plan is written by Sam." crumbs={[{ name: 'Services' }]} photo="/images/sam-demelo.jpg" photoPosition="center 28%">
        <Link href="/apply" className="btn btn-primary">Apply for coaching</Link>
      </PageHero>
      <section className="py-16"><div className="container-x">
        <Link href="/challenge" className="on-dark mb-8 grid gap-4 rounded-none bg-ink p-7 text-white transition hover:-translate-y-1 sm:grid-cols-[1fr_auto] sm:items-center">
          <div><p className="eyebrow">Starts January 1, 2027</p><h2 className="mt-2 text-3xl">12-Week Online Challenge: {CHALLENGE_NAME}</h2><p className="mt-2 text-sm text-white/80">Men and women, coached by Sam, Maria and Krystal. Weekly lessons, nutrition coaching, form feedback and a private community.</p></div>
          <span className="font-display font-bold uppercase text-ember-soft">See the challenge →</span>
        </Link>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:border-ember">
              <div className="relative aspect-[16/10]"><Image src={s.image} alt="" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" style={{ objectPosition: s.pos }} /></div>
              <div className="p-6"><h3 className="text-2xl group-hover:text-ember">{s.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p><p className="mt-3 text-sm font-semibold">{s.price}</p></div>
            </Link>
          ))}
        </div>
      </div></section>
      <FaqList faqs={FAQ_GENERAL} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_GENERAL), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])]} />
    </>
  )
}
