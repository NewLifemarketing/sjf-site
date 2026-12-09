import Image from 'next/image'
import Link from 'next/link'
import { SocialIcon } from '@/components/Header'
import { ADDRESS, BRAND, EMAIL, FOOTER_COLUMNS, GYM, PHONE, PHONE_HREF, SOCIAL, TAGLINE } from '@/data/site'

export function Footer() {
  return (
    <footer className="on-dark mt-6 bg-navy text-white">
      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Image src="/images/logo-white.png" alt={`${BRAND} logo`} width={439} height={186} className="h-14 w-auto" />
          <p className="mt-4 max-w-xs font-display text-lg font-bold text-white">{TAGLINE}</p>
          <p className="mt-3 text-sm text-white/70">Personal training in London, Ontario at {GYM}, and online coaching worldwide.</p>
          <ul className="mt-4 space-y-1 text-sm text-white/80">
            <li>{ADDRESS}</li>
            <li><a href={PHONE_HREF} className="hover:text-sky">{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-sky">{EMAIL}</a></li>
          </ul>
          <ul className="mt-4 flex gap-3">{SOCIAL.map((s) => (<li key={s.name}><a href={s.href} rel="noopener noreferrer" target="_blank" aria-label={`${BRAND} on ${s.name}`} className="text-white/80 hover:text-sky"><SocialIcon name={s.name} size={22} /></a></li>))}</ul>
        </div>
        {FOOTER_COLUMNS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="eyebrow">{c.title}</p>
            <ul className="mt-3 space-y-2 text-sm">{c.links.map((l) => (<li key={l.href}><Link href={l.href} className="text-white/80 hover:text-white">{l.label}</Link></li>))}</ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-4">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/service-areas" className="hover:text-white">Service Areas</Link></li>
            <li><Link href="/site-map" className="hover:text-white">Site Map</Link></li>
          </ul>
        </div>
        <p className="container-x pb-6 text-xs text-white/40">Content is general fitness education and not medical advice. Consult your doctor before starting any training or nutrition program. Individual results vary.</p>
      </div>
    </footer>
  )
}
