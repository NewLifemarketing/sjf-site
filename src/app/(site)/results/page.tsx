import { BookButton } from '@/components/BookButton'
import { ResultsGallery } from '@/components/ResultsGallery'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { RESULTS } from '@/data/results'
import { INSTAGRAM, TESTIMONIALS } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Client Results & Before and After Photos | Samantha Joe Fitness', 'Real before and after transformations from Samantha Joe’s personal training and online coaching clients, women and men, in London, Ontario and online. Most clients stay one to six years.', '/results', RESULTS[0].src)

export default function Results() {
  const t = TESTIMONIALS[0]
  return (
    <>
      <PageHero photo="/images/sam-bar.jpg" photoPosition="center 30%" eyebrow="Results" title="Real clients. Real results." intro={`${RESULTS.length} transformations from women and men Sam coaches in person in London and online. Strong looks different on everyone.`} crumbs={[{ name: 'Results' }]}>
        <BookButton />
      </PageHero>

      <section className="sec-panel"><div className="container-x">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow">Before and after</p><h2 className="mt-2 text-3xl sm:text-4xl">Client transformations</h2></div>
          <p className="max-w-sm text-sm text-muted">Tap any photo to see it full size. Individual results vary with effort.</p>
        </div>
        <ResultsGallery photos={RESULTS} />
      </div></section>

      <section className="sec-panel"><div className="container-x grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <figure>
          <p className="eyebrow">What the gym owner says</p>
          <blockquote className="mt-3 text-lg leading-relaxed">“{t.quote}”</blockquote>
          <figcaption className="mt-4 font-display font-bold">{t.name}, <span className="font-normal text-muted">{t.role}</span></figcaption>
        </figure>
        <div className="space-y-4">
          <div className="card p-6"><p className="eyebrow">Spring challenge winner</p><p className="mt-2 leading-relaxed">Jenn won Sam’s first 12-week challenge: she lost 5 lbs and had noticeable body recomposition.</p></div>
          <div className="card p-6"><p className="eyebrow">What to expect in 12 weeks</p><p className="mt-2 leading-relaxed">With consistent effort: 5 to 10+ lbs of weight loss, body recomposition, and more confidence in and out of the gym.</p></div>
        </div>
      </div></section>

      <section className="py-2.5"><div className="container-x">
        <div className="on-dark flex flex-col items-start justify-between gap-6 rounded-[20px] bg-navy p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl"><h2 className="text-3xl sm:text-4xl">Your before photo starts here.</h2><p className="mt-3 text-lg text-white/85">Book a free 15 to 30 minute call and Sam will map out what your next 12 weeks could look like.</p></div>
          <div className="flex flex-wrap items-center gap-4"><BookButton /><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-white">More on Instagram</a></div>
        </div>
      </div></section>

      <FaqList faqs={FAQ_GENERAL.slice(0, 5)} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_GENERAL.slice(0, 5)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Results', path: '/results' }])]} />
    </>
  )
}
