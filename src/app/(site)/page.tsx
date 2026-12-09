import { Apple, Award, BicepsFlexed, Check, Dumbbell, HeartPulse } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { AdVideo } from '@/components/AdVideo'
import { DefaultCta, FaqList, JsonLd, SectionHead } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { ADDRESS, BRAND, CHALLENGE_NAME, CHALLENGE_PLAN, CHALLENGE_PRICE, CHALLENGE_PRICE_EARLY, CHALLENGE_START, GYM, TESTIMONIALS } from '@/data/site'
import { faqLd, meta } from '@/lib/seo'
import { BookButton } from '@/components/BookButton'

export const metadata = meta('Samantha Joe Fitness | Personal Trainer & Online Coach in London, Ontario', 'Personal training in London, Ontario at DeMelo Fitness, online coaching worldwide, 12-week challenges, nutrition coaching and fascial stretch therapy with Samantha Joe. Strong looks different on everyone.', '/')

// Layout follows the original samanthajoefitness.com home page block for block; the sections after the gym tour video are extra SEO content in the same style.
const offers = [
  { icon: Dumbbell, t: 'Personal Training', d: '1 on 1 session towards your tailored plan. These 60 minute sessions get results.', href: '/services/personal-training' },
  { icon: HeartPulse, t: 'Fascial Stretch Therapy', d: 'Assisted stretching to target fascia, improve mobility, reduce pain, and restore movement.', href: '/services/fascial-stretch-therapy' },
  { icon: BicepsFlexed, t: '12 Week Challenges', d: 'Join one of my 12 week online challenges for a chance to reinvest in personal training with me.', href: '/challenge' },
  { icon: Apple, t: 'Transformative Nutrition', d: 'Nutrition planning that incorporates your favourite foods for a sustainable diet.', href: '/services/nutrition-coaching' },
]
const challengeIncludes = ['12 weeks of training, gym or home versions', 'A new video lesson every Sunday', 'Nutrition coaching: your own macros and meal plan', 'Weekly check-ins with coach feedback', 'Form reviews on your lifts', 'Private community, team challenges + 3 Zoom calls']
const steps = [
  { t: 'Apply', d: 'Fill out the short application, DM Sam on Instagram or comment on a post.' },
  { t: 'Free game plan call', d: 'A 15 to 30 minute Zoom (or a meeting at the gym if you are local) about your goal and why now.' },
  { t: 'Choose your package', d: 'You pick the format that fits and Sam sends your invoice.' },
  { t: 'Onboard and start', d: 'Sign your agreement, fill in your intake form, book your onboarding call. Sam builds your program and meal plan, and your week 1 lesson arrives.' },
]

function YouTube({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[10px] bg-ink">
      <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`} title={title} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="absolute inset-0 h-full w-full" />
    </div>
  )
}

function Split({ img, alt, pos, reverse, children }: { img: string; alt: string; pos?: string; reverse?: boolean; children: React.ReactNode }) {
  return (
    <section className="py-2.5"><div className="container-x">
      <div className="panel grid items-center gap-6 md:grid-cols-2 md:gap-4">
        <div className={`md:px-2 ${reverse ? 'md:order-2' : ''}`}>{children}</div>
        <div className={`relative aspect-[4/3] overflow-hidden rounded-[10px] bg-ink ${reverse ? 'md:order-1' : ''}`}>
          <Image src={img} alt={alt} fill sizes="(min-width:768px) 46vw, 92vw" className="object-cover" style={{ objectPosition: pos ?? 'center 25%' }} />
        </div>
      </div>
    </div></section>
  )
}

export default function Home() {
  const t = TESTIMONIALS[0]
  return (
    <>
      {/* Hero: full-bleed photo, logo centred, headline bottom-left. Desktop sizes measured from the original site: 870px tall, 30% black tint, photo at 63% 30%, logo ~272px wide, 155px under the button. */}
      <section className="on-dark relative -mt-[88px] flex min-h-[680px] flex-col overflow-hidden bg-ink text-white sm:h-[870px]">
        <Image src="/images/sam-bar.jpg" alt="Samantha Joe, personal trainer in London, Ontario, smiling with a barbell at DeMelo Fitness" fill priority quality={90} sizes="100vw" className="object-cover" style={{ objectPosition: '63% 30%' }} />
        <div className="absolute inset-0 bg-black/30" aria-hidden />
        <div className="relative flex justify-center pt-32 sm:pt-[7.25rem]">
          <Image src="/images/logo-white.png" alt={`${BRAND} logo`} width={439} height={186} priority className="h-auto w-60 sm:w-[17rem]" />
        </div>
        <div className="container-x relative mt-auto pb-12 sm:pb-[155px]">
          <h1 className="max-w-2xl text-[2.1rem] leading-[1.15] sm:text-[43px]">Personal Training in London, Ontario. 10+ Years Experience</h1>
          <p className="mt-4 max-w-xl text-base text-white sm:text-lg">Strong looks different on everyone, let’s find what it means for you.</p>
          <BookButton className="mt-6" />
        </div>
      </section>

      {/* Intro video + four offers, attached under the menu like the original */}
      <section className="pb-2.5"><div className="container-x">
        <div className="mt-2.5 rounded-[20px] bg-white px-4 pb-12 pt-4">
          <YouTube id="6VikqRgB4vQ" title="Samantha Joe Fitness introduction" />
          <div className="mx-auto mt-12 max-w-2xl px-2 text-center">
            <p className="eyebrow">What I offer</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Ways to work with Sam</h2>
            <p className="mt-3 text-muted">In person at {GYM} in London, Ontario, or online wherever you are.</p>
          </div>
          <ul className="mt-10 grid gap-8 px-2 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o) => (
              <li key={o.t}>
                <Link href={o.href} className="group block">
                  <o.icon size={52} strokeWidth={1.4} aria-hidden />
                  <h3 className="mt-4 text-xl group-hover:text-sky-deep">{o.t}</h3>
                  <p className="mt-2 text-[.95rem] leading-relaxed">{o.d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div></section>

      {/* The 12-week challenge is what Sam is pushing, so it sits right under her offers */}
      <section className="py-2.5"><div className="container-x"><div className="panel grid items-center gap-8 sm:p-10 md:grid-cols-[1fr_17rem] lg:gap-12">
        <div>
          <p className="eyebrow">12-week online challenge · Starts {CHALLENGE_START}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">{CHALLENGE_NAME}: ready to lock in for 12 weeks?</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">Learn how to structure your meal plan around your life, cut through the noise and finally get results, with a team that has your back. For men and women, at the gym or at home.</p>
          <ul className="mt-6 grid gap-x-6 gap-y-2.5 text-[.95rem] sm:grid-cols-2">
            {challengeIncludes.map((x) => (<li key={x} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-sky-deep" aria-hidden />{x}</li>))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[14px] bg-cream px-5 py-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-navy">Launch price</p>
              <p className="mt-1 flex items-end gap-3 leading-none">
                <span className="font-display text-5xl font-extrabold">{CHALLENGE_PRICE_EARLY}</span>
                <span className="pb-1 font-display text-2xl font-bold text-muted/70 line-through decoration-[#ff4d4d] decoration-[3px]">{CHALLENGE_PRICE}</span>
                <span className="mb-1 rounded-full bg-sky px-3 py-1 font-display text-xs font-extrabold uppercase tracking-wide">Save $100</span>
              </p>
            </div>
            <p className="text-sm text-muted"><strong className="font-display text-base text-ink">or {CHALLENGE_PLAN}</strong><br />Only about 30 spots.</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3"><BookButton /><Link href="/challenge" className="btn btn-outline">Challenge details</Link></div>
        </div>
        <AdVideo className="md:max-w-none [&_video]:rounded-[14px]" />
      </div></div></section>


      <Split img="/images/sam-portrait.jpg" alt="Samantha Joe smiling at DeMelo Fitness" pos="center 30%">
        <p className="font-display text-2xl font-bold leading-snug sm:text-[1.75rem]">I believe in sustainable habits over quick fixes, real-life balance over extremes, and creating programs that support the whole person: physically, mentally, and emotionally.</p>
        <p className="mt-5 text-[.95rem]">Mission Statement, SJF</p>
      </Split>

      <Split img="/images/sam-demelo.jpg" alt="Samantha Joe and Josh DeMelo at DeMelo Fitness in London" pos="center 30%" reverse>
        <blockquote className="leading-relaxed">“{t.quote}”</blockquote>
        <p className="mt-5 font-display font-bold">Gym Owner &amp; Industry Expert, {t.name}</p>
      </Split>

      <Split img="/images/sam-frankie.jpg" alt="Samantha Joe holding Frankie Joe, the SJF mascot" pos="center 35%">
        <p className="leading-relaxed">Meet Frankie Joe, “the house-hippo”, AKA “land-seal”, AKA “sausage roll”. She is the official SJF mascot. Part emotional support dog, part gym greeter who roams our space in search of belly rubs and treats. If you don’t love bullies yet, you haven’t met Frankie.</p>
      </Split>

      <section className="py-2.5"><div className="container-x"><div className="panel grid items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-10 sm:p-8">
        <YouTube id="oxbGLrsIZaM" title="DeMelo Fitness gym renovation update and tour" />
        <div>
          <p className="eyebrow">Where we train</p>
          <h2 className="mt-2 text-2xl sm:text-3xl">{GYM}, London</h2>
          <p className="mt-3 leading-relaxed text-muted">In-person sessions happen at {GYM}, {ADDRESS}. Take the full tour of the newly renovated gym.</p>
        </div>
      </div></div></section>

      {/* Extra SEO content, same panel style */}
      <section className="py-2.5"><div className="container-x"><div className="panel sm:p-10">
        <p className="eyebrow">Meet your coach</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Samantha Joe</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">For years Sam lived by rules and said no to a lot of life. After CrossFit competitions, powerlifting and bodybuilding, she is now an ex-bodybuilder turned life-liver who teaches women balance and discipline without the extremes. 15+ years in the gym, 10+ years coaching, in person in London and online across Canada.</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-3">
          {['ISSA Certified Personal Trainer', 'DTS Level 1 and DTS FST Level 1 (Fascial Stretch Therapy)', '2nd place, Women’s Figure Athlete, King Kong Championships 2023'].map((a) => (<li key={a} className="flex gap-3 text-sm"><Award size={18} className="mt-0.5 shrink-0" aria-hidden />{a}</li>))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3"><BookButton /><Link href="/about" className="btn btn-outline">Sam’s story</Link></div>
      </div></div></section>

      <section className="py-2.5"><div className="container-x"><div className="panel sm:p-10">
        <SectionHead eyebrow="How it works" title="From first message to first session" />
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (<li key={s.t}><span className="font-display text-4xl font-extrabold text-sky-deep">{i + 1}</span><h3 className="mt-2 text-xl">{s.t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p></li>))}
        </ol>
      </div></div></section>

      <FaqList faqs={FAQ_GENERAL.slice(0, 8)} />
      <DefaultCta />
      <JsonLd data={faqLd(FAQ_GENERAL.slice(0, 8))} />
    </>
  )
}
