import { ArrowRight, Award, Dumbbell, Flame, Laptop, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { AdVideo } from '@/components/AdVideo'
import { DefaultCta, FaqList, JsonLd, Marquee, SectionHead } from '@/components/ui'
import { POSTS, fmtDate } from '@/data/blog'
import { FAQ_GENERAL } from '@/data/faqs'
import { CHALLENGE_NAME, CHALLENGE_START, DIFFERENT, SERVICES, STATS, TESTIMONIALS } from '@/data/site'
import { faqLd, meta } from '@/lib/seo'

export const metadata = meta('Samantha Joe Fitness | Personal Trainer & Online Coach in London, Ontario', 'Personal training in London, Ontario at DeMelo Fitness, online coaching worldwide, 12-week challenges, nutrition coaching and fascial stretch therapy with Samantha Joe. Strong looks different on everyone.', '/')

const icons = [Dumbbell, Laptop, Sparkles, Flame]
const steps = [
  { t: 'Apply', d: 'Fill out the short application, DM Sam on Instagram or comment on a post.' },
  { t: 'Free game plan call', d: 'A 15 to 30 minute Zoom (or a meeting at the gym if you are local) about your goal and why now.' },
  { t: 'Choose your package', d: 'You pick the format that fits and Sam sends your invoice.' },
  { t: 'Onboard and start', d: 'Sign your agreement, fill in your intake form, book your onboarding call. Sam builds your program and meal plan, and your week 1 lesson arrives.' },
]

export default function Home() {
  const featured = SERVICES.filter((s) => ['personal-training', 'online-coaching', 'hybrid-coaching', 'fascial-stretch-therapy'].includes(s.slug))
  const t = TESTIMONIALS[0]
  return (
    <>
      <section className="hero-glow on-dark relative overflow-hidden text-white">
        <div className="container-x grid items-end gap-6 pt-12 lg:grid-cols-[1.25fr_.75fr] lg:pt-16">
          <div className="pb-12 lg:pb-20">
            <p className="eyebrow">London, Ontario · In person + online</p>
            <h1 className="mt-5 text-[4.2rem] leading-[.88] sm:text-[6.5rem] lg:text-[9.5rem]">Stop waiting to be <span className="mark">ready.</span></h1>
            <p className="mt-6 max-w-xl text-xl font-semibold leading-snug text-white">You don’t need more motivation. You need a coach, a system and someone who won’t let you quit on yourself. Become her. No perfect required.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/apply" className="btn btn-primary">Apply for coaching</Link>
              <Link href="/challenge" className="btn btn-outline text-white">12-week challenge</Link>
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-white/70">Free game plan call · No pressure · No pitch</p>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -left-3 bottom-0 right-6 top-10 bg-ember" aria-hidden />
            <Image src="/images/sam-portrait.jpg" alt="Samantha Joe, personal trainer and online coach in London, Ontario" width={1600} height={1600} priority sizes="(min-width:1024px) 38vw, 90vw" className="relative z-10 h-auto w-full border-[3px] border-white object-cover" />
            <span className="sticker absolute -top-2 right-2 z-20 text-2xl">Become HER</span>
            <span className="sticker absolute bottom-6 -left-3 z-20 -rotate-0 bg-white text-xl" style={{ transform: 'rotate(4deg)' }}>15 yrs in the gym</span>
          </div>
        </div>
      </section>
      <Marquee items={['Strong looks different on everyone', 'Habits over motivation', 'Coaching not just a program', 'Bold. Warm. Real.', 'No perfect required']} />

      <Link href="/challenge" className="on-dark group block border-b-4 border-ink bg-ember text-white">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-5 sm:flex-row sm:items-center">
          <p className="font-display text-3xl uppercase leading-tight sm:text-4xl">{CHALLENGE_NAME} · 12-week online challenge · starts {CHALLENGE_START}</p>
          <span className="font-display text-lg font-bold uppercase group-hover:underline">See details and join <ArrowRight className="inline" size={18} aria-hidden /></span>
        </div>
      </Link>

      {/* Challenge ad: only renders once public/videos/ny-ad.mp4 exists */}
      <section className="bg-cream py-12 empty:hidden"><div className="container-x grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><p className="eyebrow">Starts {CHALLENGE_START}</p><h2 className="mt-2 text-5xl sm:text-6xl lg:text-7xl">Ready to lock in for 12 weeks?</h2><p className="mt-3 max-w-xl text-lg text-muted">Learn how to structure your meal plan around your life, cut through the noise and finally get results, with a team that has your back.</p><Link href="/challenge" className="btn btn-primary mt-6">Join the challenge</Link></div><AdVideo /></div></section>

      <section className="border-b-4 border-ink bg-ink py-8 text-white" aria-label="Experience">
        <div className="container-x grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {STATS.map((s) => (<div key={s.l}><p className="font-display text-6xl text-volt">{s.v}</p><p className="text-sm font-semibold uppercase tracking-wider text-white/80">{s.l}</p></div>))}
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container-x">
          <SectionHead eyebrow="Ways to work together" title="Find the format that fits your life" intro="In person in London, fully online, or both. Same method, same standards." center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((s, i) => {
              const Icon = icons[i]
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-ember">
                  <span className="grid h-12 w-12 place-items-center rounded-none bg-ember text-white"><Icon size={22} aria-hidden /></span>
                  <h3 className="mt-4 text-2xl">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.short}</p>
                  <span className="mt-4 font-display font-bold uppercase text-ember group-hover:underline">Learn more →</span>
                </Link>
              )
            })}
          </div>
          <p className="mt-6 text-center"><Link href="/services" className="font-display text-lg font-bold uppercase text-ember hover:underline">See every service →</Link></p>
        </div>
      </section>

      <section className="on-dark bg-ink py-20 text-white">
        <div className="container-x">
          <SectionHead eyebrow="What makes it different" title="It’s coaching, not just a program" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {DIFFERENT.map((d) => (<div key={d.t} className="card p-6"><h3 className="text-2xl">{d.t}</h3><p className="mt-2 leading-relaxed text-muted">{d.d}</p></div>))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y-4 border-ink bg-volt py-20 [&_.eyebrow]:!bg-ink [&_.eyebrow]:!text-volt">
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 translate-x-3 translate-y-3 bg-ink" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden  bg-ink shadow-2xl shadow-black/20"><Image src="/images/sam-bar.jpg" alt="Samantha Joe training with a barbell at DeMelo Fitness" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" style={{ objectPosition: 'center 22%' }} /></div>
            <div className="absolute -right-3 top-8 z-10 rounded-none bg-white px-4 py-3 shadow-xl sm:-right-8"><p className="font-display text-2xl font-extrabold leading-none text-ember">15+ years</p><p className="mt-1 text-xs font-semibold text-muted">in the gym</p></div>
            <div className="absolute -left-3 bottom-10 z-10 rounded-none bg-ink px-4 py-3 text-white shadow-xl sm:-left-8"><p className="font-display text-2xl font-extrabold leading-none">10+ years</p><p className="mt-1 text-xs font-semibold text-white/70">coaching</p></div>
          </div>
          <div>
            <p className="eyebrow">Meet your coach</p>
            <h2 className="mt-2 text-5xl sm:text-6xl lg:text-7xl">Samantha Joe</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">For years Sam lived by rules and said no to a lot of life. After CrossFit competitions, powerlifting and bodybuilding, she is now an ex-bodybuilder turned life-liver who teaches women balance and discipline without the extremes. Her mission: help women become their best selves without having to be perfect.</p>
            <ul className="mt-5 space-y-2">
              {['ISSA Certified Personal Trainer', 'DTS Level 1 and DTS FST Level 1 (Fascial Stretch Therapy)', '2nd place, Women’s Figure Athlete, King Kong Championships 2023'].map((a) => (<li key={a} className="flex gap-3 text-sm"><Award size={18} className="mt-0.5 shrink-0 text-ember" aria-hidden />{a}</li>))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3"><Link href="/about" className="btn btn-dark">Sam’s story</Link><Link href="/about/credentials" className="btn btn-outline">All credentials</Link></div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-[4/5] overflow-hidden border-[3px] border-ink shadow-[6px_6px_0_#0a0a0a] bg-ink"><Image src="/images/sam-demelo.jpg" alt="Samantha Joe and Josh DeMelo at DeMelo Fitness in London" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" style={{ objectPosition: 'center 30%' }} /></div>
          <figure>
            <p className="eyebrow">What the gym owner says</p>
            <blockquote className="mt-3 font-display text-3xl font-bold leading-snug sm:text-4xl">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-muted"><strong className="text-ink">{t.name}</strong>, {t.role}</figcaption>
            <p className="mt-6"><Link href="/results" className="btn btn-dark">See results</Link></p>
          </figure>
        </div>
      </section>

      <section className="on-dark bg-ink py-20 text-white">
        <div className="container-x">
          <SectionHead eyebrow="How it works" title="From first message to first session" center />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (<li key={s.t} className="card p-6"><span className="font-display text-7xl text-ember">{i + 1}</span><h3 className="mt-2 text-2xl">{s.t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p></li>))}
          </ol>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow">The SJF mascot</p>
            <h2 className="mt-2 text-5xl sm:text-6xl lg:text-7xl">Meet Frankie Joe</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">“The house-hippo,” AKA “land-seal,” AKA “sausage roll.” Frankie is a 3-year-old American pocket bully, part emotional support dog, part gym greeter who roams DeMelo Fitness in search of belly rubs and treats. If you don’t love bullies yet, you haven’t met Frankie.</p>
            <p className="mt-6"><Link href="/about/studio" className="btn btn-dark">See the studio</Link></p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden border-[3px] border-ink shadow-[6px_6px_0_#0a0a0a] bg-ink"><Image src="/images/sam-frankie.jpg" alt="Samantha Joe with Frankie Joe at the gym" fill sizes="(min-width:1024px) 36vw, 90vw" className="object-cover" /></div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container-x">
          <SectionHead eyebrow="From the blog" title="Train smarter. Eat better. Be real." />
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card group overflow-hidden transition hover:border-ember">
                <div className="relative aspect-[16/10]"><Image src={p.image} alt="" fill sizes="(min-width:640px) 30vw, 90vw" className="object-cover" style={{ objectPosition: p.pos }} /></div>
                <div className="p-5"><p className="eyebrow">{p.category}</p><h3 className="mt-2 text-xl group-hover:text-ember">{p.title}</h3><p className="mt-3 text-xs text-muted">{fmtDate(p.date)}</p></div>
              </Link>
            ))}
          </div>
          <p className="mt-6"><Link href="/blog" className="font-display text-lg font-bold uppercase text-ember hover:underline">All posts →</Link></p>
        </div>
      </section>

      <FaqList faqs={FAQ_GENERAL.slice(0, 8)} />
      <DefaultCta />
      <JsonLd data={faqLd(FAQ_GENERAL.slice(0, 8))} />
    </>
  )
}
