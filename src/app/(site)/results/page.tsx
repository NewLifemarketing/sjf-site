import Link from 'next/link'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { INSTAGRAM, TESTIMONIALS } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Client Results & Testimonials | Samantha Joe Fitness', 'What the gym owner and clients say about training with Samantha Joe in London, Ontario. Most clients stay one to six years.', '/results')

export default function Results() {
  return (
    <>
      <PageHero eyebrow="Results" title="What it looks like when it works" intro="Most of Sam’s roster has trained with her for one to six years. Here is what the people around her say." crumbs={[{ name: 'Results' }]} photo="/images/sam-demelo.jpg" photoPosition="center 28%">
        <Link href="/apply" className="btn btn-primary">Apply for coaching</Link>
      </PageHero>
      <section className="py-16"><div className="container-x grid gap-8 lg:grid-cols-2">
        {TESTIMONIALS.map((t) => (<figure key={t.name} className="card p-8"><blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote><figcaption className="mt-4 text-muted"><strong className="text-ink">{t.name}</strong>, {t.role}</figcaption></figure>))}
        <figure className="card p-8"><p className="eyebrow">Spring challenge winner</p><p className="mt-3 text-lg leading-relaxed">Jenn won Sam’s first 12-week challenge: she lost 5 lbs and had noticeable changes in her body, a great example of body recomposition.</p><figcaption className="mt-4 text-sm text-muted">Results vary based on effort. TODO: get Jenn’s written permission, quote and photos.</figcaption></figure>
        <figure className="card p-8"><p className="eyebrow">What to expect in 12 weeks</p><p className="mt-3 text-lg leading-relaxed">With consistent effort: 5 to 10+ lbs of weight loss, body recomposition (creating shape and curves), improved confidence, and clients who go from avoiding photos and dreading the gym to visible strength, shape and muscle.</p><figcaption className="mt-4 text-sm text-muted">Individual results vary.</figcaption></figure>
      </div>
      <div className="container-x mt-10 rounded-none bg-cream p-8"><p className="eyebrow">More on Instagram</p><p className="mt-2 text-muted">Client wins, transformations and reviews are posted throughout Sam’s Instagram.</p><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-4">@samanthajoefitness</a></div></section>
      <FaqList faqs={FAQ_GENERAL.slice(0, 5)} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_GENERAL.slice(0, 5)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Results', path: '/results' }])]} />
    </>
  )
}
