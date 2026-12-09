import { Mail, MapPin, Phone } from 'lucide-react'
import { ApplyForm } from '@/components/ApplyForm'
import { FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_AREAS } from '@/data/faqs'
import { ADDRESS, EMAIL, GYM, INSTAGRAM, PHONE, PHONE_HREF } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Contact Samantha Joe Fitness | London, Ontario', 'Call, text, email or DM Samantha Joe Fitness. Train at DeMelo Fitness, 275 Colborne Street, London, Ontario, or coach online.', '/contact')

export default function Contact() {
  return (
    <>
      <PageHero photo="/images/sam-portrait.jpg" photoPosition="center 15%" eyebrow="Contact" title="Say hello" intro="Questions before you apply? Call, text, email or DM Sam on Instagram." crumbs={[{ name: 'Contact' }]} />
      <section className="sec-panel"><div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <div className="card flex gap-4 p-6"><Phone className="mt-1 text-ember" aria-hidden /><div><p className="eyebrow">Call or text</p><a href={PHONE_HREF} className="mt-1 block text-xl font-semibold hover:text-sky-deep">{PHONE}</a></div></div>
          <div className="card flex gap-4 p-6"><Mail className="mt-1 text-ember" aria-hidden /><div><p className="eyebrow">Email</p><a href={`mailto:${EMAIL}`} className="mt-1 block break-all text-lg font-semibold hover:text-sky-deep sm:text-xl lg:text-lg xl:text-xl">{EMAIL}</a></div></div>
          <div className="card flex gap-4 p-6"><MapPin className="mt-1 text-ember" aria-hidden /><div><p className="eyebrow">Where Sam trains clients</p><p className="text-xl font-semibold">{GYM}</p><p className="text-muted">{ADDRESS}</p><p className="mt-1 text-sm text-muted">By appointment.</p></div></div>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn btn-dark w-full">DM on Instagram @samanthajoefitness</a>
          <div className="overflow-hidden rounded-[10px]"><iframe title={`Map of ${GYM}`} src="https://www.google.com/maps?q=275+Colborne+Street,+London,+Ontario&output=embed" className="h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
        <ApplyForm />
      </div></section>
      <FaqList faqs={FAQ_AREAS} />
      <JsonLd data={[faqLd(FAQ_AREAS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])]} />
    </>
  )
}
