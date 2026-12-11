import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { QuickContact } from '@/components/QuickContact'
import { BookButton } from '@/components/BookButton'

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

// Same photo at the top of every page (the main photo from the original site).
// The homepage keeps the barbell photo; inner pages pass their own photo to PageHero.
export const HERO_PHOTO = { src: '/images/sam-bar.jpg', pos: 'center 30%', alt: 'Samantha Joe, personal trainer in London, Ontario, smiling with a barbell at DeMelo Fitness' }

export function PageHero({ eyebrow, title, intro, crumbs, photo = '/images/sam-portrait.jpg', photoPosition = 'center 15%', focusY, children }: { eyebrow?: string; title: string; intro?: string; crumbs?: Crumb[]; photo?: string; photoPosition?: string; focusY?: number; seed?: string; avoid?: string; children?: React.ReactNode }) {
  return (
    <section className={`on-dark relative -mt-[88px] flex min-h-[520px] items-end overflow-hidden bg-ink text-white sm:min-h-[580px]`}>
      {focusY === undefined ? (
        <Image src={photo} alt="" fill priority quality={90} sizes="100vw" className="object-cover" style={{ objectPosition: photoPosition }} />
      ) : (
        // Focal point: keeps the point focusY (0-1 down a square photo, e.g. her face) in the middle of the visible hero
        // (below the 88px header) at any width, without changing the hero's height. cq units = this box's size.
        <div className="absolute inset-0" style={{ containerType: 'size' }}>
          <Image src={photo} alt="" fill priority quality={90} sizes="100vw" className="object-cover" style={{ objectPosition: `50% clamp(calc(100cqh - max(100cqw, 100cqh)), calc(50cqh + 44px - ${focusY} * max(100cqw, 100cqh)), 0px)` }} />
        </div>
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/20" aria-hidden />
      <div className="container-x relative pb-12 pt-32">
        {crumbs && <Breadcrumbs items={crumbs} dark />}
        {eyebrow && <p className="eyebrow mt-4">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{intro}</p>}
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, intro, center }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  )
}

export function FaqList({ faqs, title = 'Frequently asked questions', eyebrow = 'FAQ', newsletter = true, children }: { faqs: { q: string; a: string }[]; title?: string; eyebrow?: string; newsletter?: boolean; children?: React.ReactNode }) {
  return (
    <section className="py-3" aria-labelledby="faq-h">
      <div className="container-x"><div className="panel grid gap-10 sm:p-10 lg:grid-cols-[1fr_1.6fr]">
        <div><p className="eyebrow">{eyebrow}</p><h2 id="faq-h" className="mt-2 text-3xl sm:text-4xl">{title}</h2>{newsletter && <QuickContact />}{children}</div>
        <div className="divide-y divide-line">
          {faqs.map((f) => (
            <details key={f.q} className="py-4">
              <summary className="flex items-center justify-between gap-4 font-semibold"><span>{f.q}</span><ChevronDown className="faq-chevron shrink-0 transition" size={20} aria-hidden /></summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div></div>
    </section>
  )
}

export function CtaBand({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <section className="py-3">
      <div className="container-x"><div className="on-dark flex flex-col items-start justify-between gap-6 rounded-[20px] bg-navy p-8 text-white sm:p-12 lg:flex-row lg:items-center">
        <div className="max-w-2xl"><h2 className="text-3xl sm:text-4xl">{title}</h2>{text && <p className="mt-3 text-lg text-white/85">{text}</p>}</div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div></div>
    </section>
  )
}

// TODO: only 4 photos so far. Swap in more from the Drive "SJF" folder (Raw Photos / Cover Photos) as they arrive.
const BANNER = [
  { src: '/images/sam-bar.jpg', pos: 'center 20%' },
  { src: '/images/sam-portrait.jpg', pos: 'center 15%' },
  { src: '/images/sam-demelo.jpg', pos: 'center 25%' },
  { src: '/images/sam-frankie.jpg', pos: 'center 30%' },
]

export function PhotoBanner() {
  return (
    <section aria-label="Samantha Joe Fitness" className="py-3">
      <div className="container-x grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BANNER.map((b, i) => (
          <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-ink">
            <Image src={b.src} alt="" fill sizes="(min-width:640px) 24vw, 48vw" className="object-cover" style={{ objectPosition: b.pos }} />
          </div>
        ))}
      </div>
    </section>
  )
}

export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee bg-navy py-3 text-white ${className}`} aria-hidden>
      <div className="marquee-track font-display text-lg font-bold sm:text-xl">
        {row.map((t, i) => (<span key={i} className="flex items-center gap-10">{t}<span className="text-sky">•</span></span>))}
        {row.map((t, i) => (<span key={`b${i}`} className="flex items-center gap-10">{t}<span className="text-sky">•</span></span>))}
      </div>
    </div>
  )
}

export function DefaultCta() {
  return (
    <>
      <PhotoBanner />
      <CtaBand title="Stop waiting. Start strong." text="Apply for coaching and book a free 15 to 30 minute game plan call. No pressure, no pitch.">
        <BookButton />
        <Link href="/challenge" className="btn btn-outline text-white">See the 12-week challenge</Link>
      </CtaBand>
    </>
  )
}
