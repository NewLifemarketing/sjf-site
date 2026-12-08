import Image from 'next/image'
import Link from 'next/link'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('About Samantha Joe | Personal Trainer & Coach, London, Ontario', 'Meet Samantha Joe: 15 years in the gym, 10 coaching, ex-bodybuilder turned life-liver. CrossFit, powerlifting, bodybuilding, fascial stretch therapy and habit-first coaching.', '/about')

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="The ex-bodybuilder turned life-liver" intro="Samantha has been in the gym for 15 years and coaching for 10. Her mission is simple: help women become their best selves without having to be perfect." crumbs={[{ name: 'About' }]} photo="/images/sam-portrait.jpg">
        <Link href="/apply" className="btn btn-primary">Apply for coaching</Link>
      </PageHero>
      <section className="py-16"><div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="prose-sjf">
          <h2>My story</h2>
          <p>I spent my 20s and early 30s in CrossFit competitions, then powerlifted through the COVID lockdowns, then moved into bodybuilding once gyms reopened. I competed as a team in various CrossFit competitions from 2014 to 2016, and placed 2nd as a Women’s Figure Athlete at the King Kong Championships in 2023.</p>
          <p>For years I lived by rules and said no to a lot of life. Now I am an ex-bodybuilder turned life-liver. I still carry the discipline and the knowledge, but I teach women balance and discipline without the extremes.</p>
          <p>Before going full-time with SJF, I worked under a mentor for almost two years to build the business side. Today I coach a roster of long-term in-person clients at DeMelo Fitness in London and online clients across Canada.</p>
          <h2>What I believe</h2>
          <ul>
            <li>Sustainable habits over quick fixes.</li>
            <li>Real-life balance over extremes.</li>
            <li>Programs that support the whole person: physically, mentally and emotionally.</li>
            <li>Change is an identity shift, not a motivation problem. Becoming HER is a system, not a mood.</li>
          </ul>
          <h2>Who I coach</h2>
          <p>Mostly women of all ages: beginners, busy professionals and moms, women in perimenopause and menopause, people chasing fat loss, body recomposition and glute and shape building, people training around injuries, and competitors in bikini, wellness and figure. I also coach men one-to-one, training partners and small groups.</p>
          <p>Want the credentials? <Link href="/about/credentials">See them here</Link>. Or learn <Link href="/about/philosophy">how I coach</Link>.</p>
        </div>
        <div className="space-y-6">
          <div className="relative aspect-[4/5] overflow-hidden border-[3px] border-ink shadow-[6px_6px_0_#0a0a0a] bg-ink"><Image src="/images/sam-bar.jpg" alt="Samantha Joe with a barbell" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" style={{ objectPosition: 'center 22%' }} /></div>
          <div className="card p-6"><p className="eyebrow">Away from the gym</p><p className="mt-2 text-sm leading-relaxed text-muted">Sam is working on developing her athleticism, blending functional training with bodybuilding, and plans to document her own transformation by starting a cut alongside the participants in the New Year challenge.</p></div>
        </div>
      </div></section>
      <FaqList faqs={FAQ_GENERAL.slice(0, 6)} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_GENERAL.slice(0, 6)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])]} />
    </>
  )
}
