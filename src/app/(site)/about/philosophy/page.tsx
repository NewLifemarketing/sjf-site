import Link from 'next/link'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Coaching Philosophy | Habits Over Motivation | Samantha Joe Fitness', 'Habits over motivation, balance over extremes, and learning the why. How Samantha Joe coaches training, nutrition and mindset.', '/about/philosophy')

const myths = [
  ['“I can spot-reduce belly fat.”', 'A flatter stomach comes from fat loss, protein, training and steps, not endless ab work.'],
  ['“The scale went up, so I gained fat.”', 'Weight swings with water, sodium, your cycle and alcohol. Watch the trend, not the day.'],
  ['“Same weight means no progress.”', 'Photos and measurements show changes the scale does not.'],
  ['“I have to bulk or cut to change my body.”', 'You can build muscle and lose fat at the same time.'],
  ['“I just need more motivation.”', 'Motivation comes and goes. Systems and habits carry you.'],
  ['“Fasting is magic.”', 'It only works because it puts you in a calorie deficit.'],
  ['“Lifting makes women bulky.”', 'It creates curves and shape. You burn more and can eat more with muscle. Women do not have the testosterone to get that large without steroids.'],
]

export default function Philosophy() {
  return (
    <>
      <PageHero photo="/images/sam-portrait.jpg" photoPosition="center 15%" eyebrow="About" title="Habits over motivation" intro="Competitor-level knowledge without the extremes. You learn the why, so you can keep going on your own." crumbs={[{ name: 'About', href: '/about' }, { name: 'Philosophy' }]} />
      <section className="sec-panel"><div className="container-x grid gap-10 lg:grid-cols-2">
        <div className="prose-sjf">
          <h2>How I coach</h2>
          <ul>
            <li>Change is an identity shift, not a motivation problem.</li>
            <li>I write every program and nutrition plan myself, built around foods you actually enjoy.</li>
            <li>Training adjusts to how you feel each day.</li>
            <li>Corrective, injury-conscious programming that is hip, shoulder and low-back friendly.</li>
            <li>Weekly lessons on mindset, habits, nutrition and training.</li>
            <li>Weekly check-ins with personal voice note feedback.</li>
          </ul>
          <h2>Not a fit?</h2>
          <p>If you are shopping on price first, looking for a quick fix or an extreme diet, or will not own your check-ins and habits, this probably is not the right coach. Training is an investment, not an expense.</p>
          <p><Link href="/blog">Read the blog</Link> for more.</p>
        </div>
        <div>
          <h2 className="text-4xl">Myths I correct every week</h2>
          <ul className="mt-6 space-y-3">{myths.map(([m, a]) => (<li key={m} className="card p-5"><p className="font-semibold">{m}</p><p className="mt-1 text-sm text-muted">{a}</p></li>))}</ul>
        </div>
      </div></section>
      <FaqList faqs={FAQ_GENERAL.slice(0, 5)} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_GENERAL.slice(0, 5)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, { name: 'Philosophy', path: '/about/philosophy' }])]} />
    </>
  )
}
