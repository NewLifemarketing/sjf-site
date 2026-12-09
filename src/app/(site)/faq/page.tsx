import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_AREAS, FAQ_CHALLENGE, FAQ_GENERAL } from '@/data/faqs'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('FAQ | Samantha Joe Fitness, London, Ontario', 'Answers about personal training, online and hybrid coaching, nutrition, payment plans, cancellation and the 12-week challenge.', '/faq')
const all = [...FAQ_GENERAL, ...FAQ_CHALLENGE, ...FAQ_AREAS]

export default function Faq() {
  return (
    <>
      <PageHero photo="/images/sam-portrait.jpg" photoPosition="center 15%" eyebrow="FAQ" title="Questions, answered" intro="The things clients ask Sam most, with straight answers." crumbs={[{ name: 'FAQ' }]} />
      <FaqList faqs={all} title="Everything you wanted to ask" />
      <DefaultCta />
      <JsonLd data={[faqLd(all), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }])]} />
    </>
  )
}
