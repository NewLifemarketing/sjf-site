import { Award } from 'lucide-react'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { CREDENTIALS, SPECIALTIES } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Credentials | Samantha Joe Fitness, London, Ontario', 'ISSA Certified Personal Trainer, DTS Level 1, DTS FST Level 1 (Fascial Stretch Therapy), CPR and First Aid. Competition and coaching background.', '/about/credentials')

export default function Credentials() {
  return (
    <>
      <PageHero eyebrow="About" title="Credentials & background" intro="Certified coaching knowledge with fifteen years of real training behind it." crumbs={[{ name: 'About', href: '/about' }, { name: 'Credentials' }]} photo="/images/sam-bar.jpg" photoPosition="center 22%" />
      <section className="py-16"><div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl">Certifications</h2>
          <ul className="mt-6 space-y-4">{CREDENTIALS.map((c) => (<li key={c.n} className="card flex gap-4 p-5"><Award className="mt-1 shrink-0 text-ember" aria-hidden /><div><h3 className="text-xl">{c.n}</h3>{c.by && <p className="text-sm font-semibold text-muted">{c.by}</p>}{c.d && <p className="mt-1 text-sm text-muted">{c.d}</p>}</div></li>))}</ul>
          <p className="mt-4 text-xs text-muted">TODO: confirm certification years with Sam.</p>
        </div>
        <div>
          <h2 className="text-4xl">Specialties</h2>
          <ul className="mt-6 space-y-3">{SPECIALTIES.map((s) => (<li key={s} className="card p-5 text-muted">{s}</li>))}</ul>
          <h2 className="mt-10 text-4xl">Competition</h2>
          <ul className="mt-4 space-y-3 text-muted"><li className="card p-5">Women’s Figure Athlete: <strong className="text-ink">2nd place</strong>, King Kong Championships, 2023</li><li className="card p-5">Various CrossFit competitions as a team, 2014 to 2016</li></ul>
        </div>
      </div></section>
      <FaqList faqs={FAQ_GENERAL.slice(0, 5)} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_GENERAL.slice(0, 5)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, { name: 'Credentials', path: '/about/credentials' }])]} />
    </>
  )
}
