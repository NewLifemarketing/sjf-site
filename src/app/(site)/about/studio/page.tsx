import Image from 'next/image'
import Link from 'next/link'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_AREAS, FAQ_GENERAL } from '@/data/faqs'
import { ADDRESS, GYM } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('The Studio | DeMelo Fitness, 275 Colborne Street, London, Ontario', 'Samantha Joe Fitness trains clients at DeMelo Fitness, a private studio in London, Ontario with top-of-the-line equipment and 24/7 member access.', '/about/studio')
const faqs = [...FAQ_AREAS, FAQ_GENERAL.find((f) => f.q.includes('intimidating'))!]

export default function Studio() {
  return (
    <>
      <PageHero eyebrow="About" title="The studio" intro={`${GYM}, ${ADDRESS}. A private studio, never crowded, with top-of-the-line equipment and a supportive community.`} crumbs={[{ name: 'About', href: '/about' }, { name: 'The Studio' }]} photo="/images/sam-demelo.jpg" photoPosition="center 28%" />
      <section className="py-16"><div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div className="prose-sjf">
          <h2>Where Sam trains clients</h2>
          <p>Sam has trained at DeMelo Fitness since 2022. Gym owner Josh DeMelo says they “couldn’t imagine the place without her.” Personal training clients get a discounted 24/7 DeMelo Fitness membership.</p>
          <p>Check out the new location, and stay tuned for updates on YouTube.</p>
          <h2>Meet Frankie Joe</h2>
          <p>Frankie is a 3-year-old American pocket bully who comes to work every day. She is the official SJF mascot, and she is part of the family.</p>
          <p><Link href="/apply">Apply</Link> to train with the team, or <Link href="/contact">get in touch</Link>.</p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden border-[3px] border-ink shadow-[6px_6px_0_#0a0a0a] bg-ink"><Image src="/images/sam-frankie.jpg" alt="Samantha Joe and Frankie Joe at DeMelo Fitness" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" /></div>
      </div></section>
      <FaqList faqs={faqs} />
      <DefaultCta />
      <JsonLd data={[faqLd(faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, { name: 'The Studio', path: '/about/studio' }])]} />
    </>
  )
}
