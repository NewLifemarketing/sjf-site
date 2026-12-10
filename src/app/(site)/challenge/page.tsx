import { Check, Dumbbell, MessageCircle, Repeat, Salad, Search, Trophy, Users, Video, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { AdVideo } from '@/components/AdVideo'
import { BookButton } from '@/components/BookButton'
import { Countdown, StickyBookBar } from '@/components/ChallengeBits'
import { ResultsGallery } from '@/components/ResultsGallery'
import { Breadcrumbs, FaqList, JsonLd } from '@/components/ui'
import { FAQ_CHALLENGE } from '@/data/faqs'
import { RESULTS, type ResultPhoto } from '@/data/results'
import { CHALLENGE_NAME, CHALLENGE_PLAN, CHALLENGE_PRICE, CHALLENGE_PRICE_EARLY, CHALLENGE_START, TESTIMONIALS } from '@/data/site'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

// 12 week results: 5 of Sam's picks plus the 3 she sent separately (2 guys, 1 online client). Not on the Results page.
const TWELVE_WEEK = ['01', '12', '03', '04', '08']
const twelveWeek: ResultPhoto[] = [
  { src: '/images/results/challenge-man-1.jpg', w: 1080, h: 1080, view: 'front', who: 'men', faceVisible: true },
  ...TWELVE_WEEK.slice(0, 2).map((n) => RESULTS.find((r) => r.src.endsWith(`result-${n}.jpg`))!),
  { src: '/images/results/challenge-man-2.jpg', w: 1080, h: 1080, view: 'front', who: 'men', faceVisible: true },
  { src: '/images/results/challenge-woman-1.jpg', w: 1569, h: 1036, view: 'front', who: 'women' },
  ...TWELVE_WEEK.slice(2).map((n) => RESULTS.find((r) => r.src.endsWith(`result-${n}.jpg`))!),
]

export const metadata = meta(`12-Week Online Fitness Challenge for Men & Women | ${CHALLENGE_NAME}`, `A 12-week online fitness challenge starting ${CHALLENGE_START}: training (gym or home), weekly lessons, nutrition coaching, form feedback and a private community. Coached by Samantha Joe, Maria and Krystal.`, '/challenge')

// Landing page for the challenge (ads and social traffic land here). Order follows the visitor's journey:
// promise + proof of who/when -> "this is me" -> what changes -> what you get + price -> how the weeks run -> fit -> coaches -> proof -> objections (FAQ) -> last call.
const START_ISO = '2027-01-01T00:00:00-05:00' // keep in step with CHALLENGE_START
const PRICE = CHALLENGE_PRICE
const PRICE_EARLY = CHALLENGE_PRICE_EARLY
const SPOTS = 'about 30'
const MICRO = 'Free 15 to 30 minute call · No pressure, no pitch'

const pains = [
  { icon: Repeat, t: 'You start over every Monday', d: 'Strong for a week or two, then life happens and you are back to square one.' },
  { icon: Search, t: 'The internet has you confused', d: 'Carbs are bad, carbs are fine, eat less, eat more. Everyone online says something different.' },
  { icon: Salad, t: 'Meal plans never fit your life', d: 'Rigid “eat this” plans that ignore your schedule, your family and the foods you actually like.' },
  { icon: Dumbbell, t: 'You train, but nothing changes', d: 'You show up, but without a plan, feedback or someone checking in, results stall.' },
]
const outcomes = [
  { t: 'Know your own numbers', d: 'Find your calories and macros yourself, so you never need a stranger’s meal plan again.' },
  { t: 'A meal plan built around your life', d: 'Built by you, with foods you enjoy and easy swaps, then reviewed by your coach.' },
  { t: 'Train with confidence', d: 'A program for the gym or home, adjusted for injuries, with your coach reviewing your form.' },
  { t: 'Habits that outlast the 12 weeks', d: 'Weekly lessons on the systems and habits that make change stick, not just a 12-week sprint.' },
]
const gets = [
  { icon: Dumbbell, t: '12 weeks of training', d: 'Gym and at-home versions, customized for any limitations.' },
  { icon: Video, t: 'A weekly video lesson', d: 'A 5 to 10 minute video every Sunday plus a written guide.' },
  { icon: Salad, t: 'Nutrition coaching', d: 'Your own calorie and macro targets, meal plan and swaps, reviewed by your coach.' },
  { icon: MessageCircle, t: 'Weekly check-ins + form reviews', d: 'Check in Sunday by 12 pm, feedback by Monday evening. Film your lifts for form tips.' },
  { icon: Users, t: 'Private community + 3 team Zoom calls', d: 'A team that has your back the whole way.' },
  { icon: Trophy, t: 'Weekly team challenges', d: 'A little friendly competition to keep you locked in.' },
]
const weeks = [
  { w: 'Before day 1', t: 'Get your program', d: 'Sign up, book your free call, and receive your training program (gym or home), adjusted for any injuries.' },
  { w: 'Week 1', t: 'Lock in', d: 'Your first Sunday lesson drops. Start training and meet your team in the private community.' },
  { w: 'Weeks 2 and 3', t: 'Build your nutrition', d: 'Learn to find your calories and macros and build your own meal plan and swaps. Your coach reviews it.' },
  { w: 'Every week', t: 'Lesson, train, check in', d: 'New lesson every Sunday, weekly check-in by Sunday 12 pm, coach feedback by Monday evening, plus team challenges.' },
  { w: 'Week 12', t: 'Finish strong', d: 'Three team Zoom calls across the 12 weeks, and you leave knowing how to keep going on your own.' },
]
const forYou = ['You are done starting over and want a plan you can stick to', 'You want to understand nutrition, not just follow orders', 'You train at a gym or at home, beginner or experienced', 'You want a coach and a team checking in every week']
const notForYou = ['You want a quick fix or a crash diet', 'You want a meal plan handed to you with no thinking', 'You are not ready to check in every week']

function Panel({ id, className = '', children }: { id?: string; className?: string; children: React.ReactNode }) {
  return <section id={id} className="scroll-mt-28 py-2.5"><div className="container-x"><div className={`panel sm:p-10 ${className}`}>{children}</div></div></section>
}
function Cta({ dark = false }: { dark?: boolean }) {
  return (
    <div>
      <BookButton className="w-full sm:w-auto" />
      <p className={`mt-3 text-sm ${dark ? 'text-white/75' : 'text-muted'}`}>{MICRO}</p>
    </div>
  )
}
function PriceCard() {
  return (
    <div className="rounded-[20px] bg-navy p-7 text-white on-dark">
      <p className="eyebrow">{CHALLENGE_NAME}</p>
      <p className="mt-3 flex items-end gap-3"><span className="font-display text-5xl font-extrabold leading-none">{PRICE_EARLY}</span><span className="pb-1 text-lg text-white/60 line-through">{PRICE}</span><span className="pb-1 text-sm text-white/80">CAD</span></p>
      <p className="mt-2 font-display text-lg font-bold text-sky">or {CHALLENGE_PLAN}</p>
      <p className="mt-2 text-sm text-white/85"><strong className="text-white">{PRICE_EARLY}</strong> launch price for the January 1 start. {PRICE} after.</p>
      <ul className="mt-5 space-y-2 text-sm">{['Starts ' + CHALLENGE_START + ', everyone together', 'Capped at ' + SPOTS + ' spots', 'For men and women, gym or home'].map((x) => (<li key={x} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-sky" aria-hidden />{x}</li>))}</ul>
      <div className="mt-6"><Cta dark /></div>
    </div>
  )
}

export default function Challenge() {
  const t = TESTIMONIALS[0]
  return (
    <>
      {/* 1. Hero: the promise, who/when, and the one action */}
      <section className="on-dark relative -mt-[88px] overflow-hidden bg-ink text-white">
        <Image src="/images/sam-bar.jpg" alt="" fill priority quality={90} sizes="100vw" className="object-cover" style={{ objectPosition: 'center 30%' }} />
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/30" aria-hidden />
        <div className="container-x relative grid items-center gap-10 pb-14 pt-32 lg:grid-cols-[1fr_26rem] lg:pb-20 lg:pt-36">
          <div>
            <Breadcrumbs items={[{ name: '12-Week Challenge' }]} dark />
            <p className="eyebrow mt-5">12-week online fitness challenge · Men &amp; women</p>
            <h1 className="mt-3 text-[2.4rem] leading-[1.1] sm:text-6xl">Stop starting over. Lock in for 12&nbsp;weeks.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">Learn how to build a meal plan around your life, train with a coach in your corner, and finally get results that last. Online, at the gym or at home.</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <li>📅 Starts {CHALLENGE_START}</li><li>👥 Only {SPOTS} spots</li><li>🏠 Gym or home</li>
            </ul>
          </div>

          {/* Offer card: price with strike-through, what's included, the one action, countdown */}
          <div className="w-full rounded-[20px] bg-white p-6 text-ink shadow-[0_20px_60px_rgba(0,0,0,.35)] sm:p-7 lg:max-w-[26rem] lg:justify-self-end">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-navy">Launch price</p>
              <span className="rounded-full bg-sky px-3 py-1 font-display text-xs font-extrabold uppercase tracking-wide">Save $100</span>
            </div>
            <p className="mt-2 flex items-end gap-3 leading-none">
              <span className="font-display text-6xl font-extrabold sm:text-7xl">{PRICE_EARLY}</span>
              <span className="pb-1.5 font-display text-3xl font-bold text-muted/70 line-through decoration-[#ff4d4d] decoration-[3px] sm:text-4xl">{PRICE}</span>
              <span className="pb-2 text-sm text-muted">CAD</span>
            </p>
            <p className="mt-3 font-display text-lg font-bold">or {CHALLENGE_PLAN}</p>
            <p className="mt-1 text-sm text-muted">Launch price for the January 1 start.</p>
            <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              {['12 weeks of coached training, gym or home', 'Weekly lessons + nutrition coaching', 'Weekly check-ins, form reviews and a private community'].map((x) => (<li key={x} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-sky-deep" aria-hidden />{x}</li>))}
            </ul>
            <BookButton className="mt-5 w-full" />
            <p className="mt-2 text-center text-xs text-muted">{MICRO}</p>
            <div className="mt-5 border-t border-line pt-4"><p className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-muted">Challenge starts in</p><div className="flex justify-center"><Countdown to={START_ISO} /></div></div>
          </div>
        </div>
      </section>

      {/* 2. Problem: "this is me" */}
      <Panel>
        <p className="eyebrow">Sound familiar?</p>
        <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">You don’t need more motivation. You need a system.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map((p) => (<div key={p.t} className="rounded-[14px] bg-cream p-5"><div className="flex items-center gap-3 sm:block"><p.icon size={30} strokeWidth={1.6} className="shrink-0" aria-hidden /><h3 className="text-lg sm:mt-3">{p.t}</h3></div><p className="mt-2 text-sm leading-relaxed text-muted">{p.d}</p></div>))}
        </div>
      </Panel>

      {/* 3. Outcome: what changes */}
      <Panel className="grid items-center gap-8 md:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow">In 12 weeks</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">This challenge teaches you the why, so you never need another challenge.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Most programs tell you what to do. {CHALLENGE_NAME} shows you how and why, with a team that has your back, so the results stay after week 12.</p>
          <div className="mt-6"><Cta /></div>
        </div>
        <ul className="grid gap-3">
          {outcomes.map((o) => (<li key={o.t} className="flex gap-4 rounded-[14px] bg-cream p-5"><span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky"><Check size={18} aria-hidden /></span><div><h3 className="text-lg">{o.t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{o.d}</p></div></li>))}
        </ul>
      </Panel>

      {/* 4. Offer: everything you get + price */}
      <Panel id="pricing" className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow">Everything you get</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Coaching, not just a program</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {gets.map((g) => (<li key={g.t} className="flex gap-4"><g.icon size={28} strokeWidth={1.6} className="shrink-0" aria-hidden /><div><h3 className="text-base">{g.t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{g.d}</p></div></li>))}
          </ul>
        </div>
        <div className="lg:self-start"><PriceCard /></div>
      </Panel>

      {/* 5. How the 12 weeks run */}
      <Panel id="how">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Your 12 weeks, step by step</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">
          {weeks.map((w, i) => (<li key={w.w} className="relative rounded-[14px] bg-cream p-5"><span className="font-display text-3xl font-extrabold text-sky-deep">{i + 1}</span><p className="mt-2 text-xs font-bold uppercase tracking-wider text-navy">{w.w}</p><h3 className="mt-1 text-lg">{w.t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{w.d}</p></li>))}
        </ol>
      </Panel>

      {/* 6. Fit */}
      <Panel className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[14px] bg-cream p-6"><h2 className="text-2xl">This is for you if…</h2><ul className="mt-4 space-y-3">{forYou.map((x) => (<li key={x} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-sky-deep" aria-hidden />{x}</li>))}</ul></div>
        <div className="rounded-[14px] border border-line p-6"><h2 className="text-2xl">It’s not for you if…</h2><ul className="mt-4 space-y-3 text-muted">{notForYou.map((x) => (<li key={x} className="flex gap-3"><X size={20} className="mt-0.5 shrink-0" aria-hidden />{x}</li>))}</ul></div>
      </Panel>

      {/* 7. Coaches */}
      <Panel className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
        <AdVideo className="md:max-w-[19rem] [&_video]:rounded-[14px]" />
        <div>
          <p className="eyebrow">Your coaches</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Coached by Samantha Joe, with Maria and Krystal</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">15+ years in the gym and 10+ years coaching. CrossFit competitor, powerlifter and 2nd place figure athlete at the King Kong Championships 2023, now teaching balance and discipline without the extremes. Sam is doing her own cut alongside the challenge, right there with you.</p>
          <p className="mt-4 text-sm text-muted">ISSA Certified Personal Trainer · DTS Level 1 and DTS FST Level 1</p>
        </div>
      </Panel>

      {/* 8. Proof: Sam's 12 picks from the SJF Marketing album */}
      <Panel>
        <h2 className="text-center text-3xl sm:text-4xl">12 week results</h2>
        <div className="mt-6"><ResultsGallery photos={twelveWeek} limit={twelveWeek.length} labels /></div>
        <figure className="mx-auto mt-10 max-w-3xl text-center">
          <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
          <figcaption className="mt-4 font-display font-bold">{t.name}, <span className="font-normal text-muted">{t.role}</span></figcaption>
        </figure>
      </Panel>

      {/* 9. Objections */}
      <FaqList faqs={FAQ_CHALLENGE} title="Questions before you lock in" eyebrow="FAQ" newsletter={false}>
        <div className="mt-6"><Cta /></div>
      </FaqList>

      {/* 10. Last call */}
      <section className="py-2.5"><div className="container-x">
        <div className="on-dark grid items-center gap-8 rounded-[20px] bg-navy p-8 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">January 1 is coming either way. Start it locked in.</h2>
            <p className="mt-3 text-lg text-white/85">Book your free call, ask anything, and grab one of {SPOTS} spots at the {PRICE_EARLY} launch price.</p>
            <div className="mt-6"><Countdown to={START_ISO} dark /></div>
          </div>
          <div className="lg:justify-self-end"><Cta dark /><p className="mt-4 text-sm text-white/75">Prefer to look around first? <Link href="/" className="underline hover:text-sky">Visit the home page</Link>.</p></div>
        </div>
      </div></section>

      <StickyBookBar note={`${PRICE_EARLY} launch price · Starts Jan 1`} />
      <JsonLd data={[faqLd(FAQ_CHALLENGE), breadcrumbLd([{ name: 'Home', path: '/' }, { name: '12-Week Challenge', path: '/challenge' }])]} />
    </>
  )
}
