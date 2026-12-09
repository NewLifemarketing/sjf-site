import Image from 'next/image'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { TEAM } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'
import { BookButton } from '@/components/BookButton'

export const metadata = meta('The SJF Team | Personal Trainers in London, Ontario', 'Meet the Samantha Joe Fitness team: Sam, Maria and Krystal. In-person training at DeMelo Fitness and online coaching.', '/about/team')

export default function Team() {
  return (
    <>
      <PageHero photo="/images/sam-demelo.jpg" photoPosition="center 28%" eyebrow="About" title="Meet the team" intro="Sam keeps a limited roster of long-term clients. New in-person clients mostly train with Maria, and Krystal joins the team in the new year." crumbs={[{ name: 'About', href: '/about' }, { name: 'The Team' }]} />
      <section className="sec-panel"><div className="container-x grid gap-6 md:grid-cols-3">
        {TEAM.map((m) => (
          <div key={m.slug} className="card overflow-hidden">
            <div className="relative flex aspect-[4/5] items-center justify-center bg-navy">{m.image ? <Image src={m.image} alt={m.name} fill sizes="(min-width:768px) 30vw, 90vw" className="object-cover" style={{ objectPosition: m.pos }} /> : <span className="font-display text-8xl font-extrabold text-white/90" aria-hidden>{m.name[0]}</span>}</div>
            <div className="p-6"><h2 className="text-3xl">{m.name}</h2><p className="eyebrow mt-1">{m.role}</p><p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p></div>
          </div>
        ))}
      </div>
      <p className="container-x mt-10"><BookButton /></p></section>
      <FaqList faqs={FAQ_GENERAL.slice(0, 5)} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_GENERAL.slice(0, 5)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, { name: 'The Team', path: '/about/team' }])]} />
    </>
  )
}
