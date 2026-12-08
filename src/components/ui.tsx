import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Newsletter } from '@/components/Newsletter'

export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data]
  return (<>{items.map((d, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }} />))}</>)
}

type Crumb = { name: string; href?: string }
export function Breadcrumbs({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? 'text-white/70' : 'text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="hover:text-ember-soft">Home</Link></li>
        {items.map((it, i) => (<li key={i} className="flex items-center gap-1.5"><span aria-hidden>/</span>{it.href ? <Link href={it.href} className="hover:text-ember-soft">{it.name}</Link> : <span className={dark ? 'text-white' : 'text-ink'}>{it.name}</span>}</li>))}
      </ol>
    </nav>
  )
}

export const HERO_POOL = [
  { src: '/images/sam-portrait.jpg', pos: 'center 32%' },
  { src: '/images/sam-bar.jpg', pos: 'center 22%' },
  { src: '/images/sam-demelo.jpg', pos: 'center 28%' },
  { src: '/images/sam-frankie.jpg', pos: 'center 30%' },
]
const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h }
export function pickHero(seed: string, avoid?: string) {
  const list = HERO_POOL.filter((h) => h.src !== avoid)
  return list[hash(seed) % list.length]
}

export function PageHero({ eyebrow, title, intro, crumbs, photo, photoPosition, seed, avoid, children }: { eyebrow?: string; title: string; intro?: string; crumbs?: Crumb[]; photo?: string; photoPosition?: string; seed?: string; avoid?: string; children?: React.ReactNode }) {
  const auto = pickHero(seed ?? title, avoid)
  const src = photo ?? auto.src
  const pos = photoPosition ?? HERO_POOL.find((h) => h.src === src)?.pos ?? 'center 25%'
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]" style={{ WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 40%)', maskImage: 'linear-gradient(90deg, transparent 0%, #000 40%)' }}>
        <Image src={src} alt="" fill priority sizes="(min-width:1024px) 62vw, 100vw" className="object-cover" style={{ objectPosition: pos }} />
      </div>
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/55 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-ink/60 to-transparent" aria-hidden />
      <div className="container-x relative py-16 sm:py-24">
        {crumbs && <Breadcrumbs items={crumbs} dark />}
        {eyebrow && <p className="eyebrow mt-5">{eyebrow}</p>}
        <h1 className="mt-2 max-w-4xl text-6xl sm:text-7xl lg:text-[8rem]">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, intro, center }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-5xl sm:text-6xl lg:text-7xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  )
}

export function FaqList({ faqs, title = 'Frequently asked questions', eyebrow = 'FAQ' }: { faqs: { q: string; a: string }[]; title?: string; eyebrow?: string }) {
  return (
    <section className="bg-cream py-16" aria-labelledby="faq-h">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div><p className="eyebrow">{eyebrow}</p><h2 id="faq-h" className="mt-2 text-5xl sm:text-6xl lg:text-7xl">{title}</h2><Newsletter /></div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card px-5 py-4">
              <summary className="flex items-center justify-between gap-4 font-semibold"><span>{f.q}</span><ChevronDown className="faq-chevron shrink-0 text-ember transition" size={20} aria-hidden /></summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <section className="on-dark bg-ember py-20 text-white border-y-4 border-ink">
      <div className="container-x flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl"><h2 className="text-5xl sm:text-6xl lg:text-7xl">{title}</h2>{text && <p className="mt-3 text-xl font-semibold text-white">{text}</p>}</div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  )
}

// TODO: only 4 photos so far. Swap in more from the Drive "SJF" folder (Raw Photos / Cover Photos) as they arrive.
const BANNER = [
  { src: '/images/sam-bar.jpg', pos: 'center 20%' },
  { src: '/images/sam-demelo.jpg', pos: 'center 25%' },
  { src: '/images/sam-portrait.jpg', pos: 'center 15%' },
  { src: '/images/sam-frankie.jpg', pos: 'center 30%' },
  { src: '/images/sam-demelo.jpg', pos: 'center 60%' },
]
const BANNER_SHOW = ['hidden sm:block', '', '', '', 'hidden sm:block']
const FADE = 'linear-gradient(90deg, transparent 0%, #000 24%, #000 76%, transparent 100%)'

export function PhotoBanner() {
  return (
    <section aria-label="Samantha Joe Fitness" className="on-dark relative overflow-hidden bg-ink">
      <div className="flex h-[250px] sm:h-[330px] lg:h-[430px]">
        {BANNER.map((b, i) => (
          <div key={i} className={`relative -mx-[3.5%] h-full min-w-0 flex-1 ${BANNER_SHOW[i]}`} style={{ WebkitMaskImage: FADE, maskImage: FADE }}>
            <Image src={b.src} alt="" fill sizes="(min-width:640px) 24vw, 38vw" className="object-cover" style={{ objectPosition: b.pos }} />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-ink to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-ink to-transparent" aria-hidden />
    </section>
  )
}

export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee border-y-4 border-ink bg-volt py-3 text-ink ${className}`} aria-hidden>
      <div className="marquee-track font-display text-3xl uppercase sm:text-4xl">
        {row.map((t, i) => (<span key={i} className="flex items-center gap-10">{t}<span>✦</span></span>))}
        {row.map((t, i) => (<span key={`b${i}`} className="flex items-center gap-10">{t}<span>✦</span></span>))}
      </div>
    </div>
  )
}

export function DefaultCta() {
  return (
    <>
      <PhotoBanner />
      <CtaBand title="Stop waiting. Become HER." text="Apply for coaching and book a free 15 to 30 minute game plan call. No pressure, no pitch.">
        <Link href="/apply" className="btn btn-primary">Apply for coaching</Link>
        <Link href="/challenge" className="btn btn-outline text-white">See the 12-week challenge</Link>
      </CtaBand>
    </>
  )
}
