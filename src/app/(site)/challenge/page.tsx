import { Check } from 'lucide-react'
import Link from 'next/link'
import { AdVideo } from '@/components/AdVideo'
import { DefaultCta, FaqList, JsonLd, PageHero, SectionHead } from '@/components/ui'
import { FAQ_CHALLENGE } from '@/data/faqs'
import { CHALLENGE_NAME, CHALLENGE_START } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta(`12-Week Online Fitness Challenge for Men & Women | ${CHALLENGE_NAME}`, `A 12-week online fitness challenge starting ${CHALLENGE_START}: training (gym or home), weekly lessons, nutrition coaching, form feedback and a private community. Coached by Samantha Joe, Maria and Krystal.`, '/challenge')

const steps = [
  'Sign up and get your training program (gym and at-home versions), adjusted for any injuries or limitations.',
  'Every Sunday a new lesson drops: a 5 to 10 minute video from your coach plus a written guide on building the systems and habits that create change.',
  'Weeks 2 and 3 teach you to find your own calories and macros, build your own meal plan and make meal swaps. Your coach reviews it.',
  'Film your lifts and get personal form feedback from your coach.',
  'Weekly check-in due Sunday by 12 pm. Your coach replies by Monday evening.',
  'Weekly team challenges.',
  'Three team Zoom calls across the 12 weeks.',
]
const gets = ['12 weeks of training (gym or home), customized for limitations', 'A weekly video lesson and written guide', 'Nutrition coaching: your own calorie and macro targets, meal plan and swaps, reviewed by your coach', 'Weekly check-ins with coach feedback, and form reviews', 'A private online community', 'Weekly team challenges', 'Three team Zoom calls']

export default function Challenge() {
  return (
    <>
      <PageHero eyebrow={`Starts ${CHALLENGE_START} · about 30 spots`} title={`12 weeks. ${CHALLENGE_NAME}.`} intro="Want to know how to structure your meal plan around you and your lifestyle, cut through the noise online, and finally get results? This challenge teaches you the why, with a team that has your back. For men and women." crumbs={[{ name: '12-Week Challenge' }]} photo="/images/sam-bar.jpg" photoPosition="center 22%">
        <Link href="/apply" className="btn btn-primary">Join the challenge</Link>
        <Link href="#how" className="btn btn-outline text-white">How it works</Link>
      </PageHero>
      <section className="py-16"><div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div id="how">
          <SectionHead eyebrow="How it works" title="Start to finish" />
          <ol className="mt-6 space-y-3">
            {steps.map((s, i) => (<li key={s} className="card flex gap-4 p-5"><span className="font-display text-4xl font-extrabold leading-none text-ember">{i + 1}</span><p className="leading-relaxed text-muted">{s}</p></li>))}
          </ol>
          <h2 className="mt-12 text-3xl">What you get</h2>
          <ul className="mt-4 space-y-2">{gets.map((x) => (<li key={x} className="flex gap-2"><Check size={20} className="mt-0.5 shrink-0 text-ember" aria-hidden />{x}</li>))}</ul>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-40 lg:self-start">
          <AdVideo />
          <div className="card p-6"><p className="eyebrow">Investment</p><p className="mt-2 font-display text-5xl font-extrabold text-ember">$597 <span className="text-lg text-muted">CAD</span></p><p className="mt-2 text-sm text-muted"><strong className="text-ink">$497</strong> for current SJF clients and during the first week of launch. Payment plans offered. Capped at about 30 spots.</p><Link href="/apply" className="btn btn-primary mt-4 w-full">Join the challenge</Link></div>
          <div className="card p-6"><p className="eyebrow">Your coaches</p><p className="mt-2 text-sm text-muted">Samantha, Maria and Krystal. Everyone starts together on {CHALLENGE_START}.</p><Link href="/about/team" className="mt-3 inline-block font-semibold text-ember hover:underline">Meet the team →</Link></div>
          <div className="card p-6"><p className="eyebrow">Last round</p><p className="mt-2 text-sm text-muted">The spring challenge winner, Jenn, lost 5 lbs and had noticeable body recomposition. Results vary with effort.</p></div>
        </aside>
      </div></section>
      <FaqList faqs={FAQ_CHALLENGE} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_CHALLENGE), breadcrumbLd([{ name: 'Home', path: '/' }, { name: '12-Week Challenge', path: '/challenge' }])]} />
    </>
  )
}
