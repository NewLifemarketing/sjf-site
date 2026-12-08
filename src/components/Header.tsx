'use client'
import { ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { BRAND, NAV, PROMO_LINES, UTILITY_LEFT, UTILITY_RIGHT } from '@/data/site'

function Promo() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % PROMO_LINES.length), 4500); return () => clearInterval(t) }, [])
  return <p className="hidden min-h-5 text-center font-display text-base font-extrabold uppercase leading-5 tracking-[.14em] lg:block" aria-live="off">{PROMO_LINES[i]}</p>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState<string | null>(null)
  const [acc, setAcc] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setDrop(null) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDrop(null); setOpen(false) } }
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [])
  const close = () => { setOpen(false); setDrop(null) }
  const link = 'whitespace-nowrap px-2.5 py-2 font-display text-lg uppercase tracking-wide hover:text-volt xl:px-3 xl:text-xl'

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-volt text-ink border-b-4 border-ink">
        <div className="container-x flex items-center justify-between gap-4 py-2 text-xs font-semibold">
          <nav aria-label="Utility left" className="flex gap-4">{UTILITY_LEFT.map((l) => (<Link key={l.href} href={l.href} className="hover:underline">{l.label}</Link>))}</nav>
          <Promo />
          <nav aria-label="Utility right" className="flex gap-4">{UTILITY_RIGHT.map((l) => (<Link key={l.href} href={l.href} className="hover:underline">{l.label}</Link>))}</nav>
        </div>
      </div>
      <div ref={ref} className="container-x pt-3">
        <div className="on-dark relative flex items-center justify-between border-[3px] border-white bg-ink px-4 py-2 text-white shadow-[6px_6px_0_#ff4a14] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" onClick={close} className="flex items-center" aria-label={`${BRAND} home`}>
            <Image src="/images/logo-white.png" alt={`${BRAND} logo`} width={160} height={90} className="h-14 w-auto" priority />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((g) => g.href && g.items.length === 0 ? (
              <Link key={g.label} href={g.href} className={link}>{g.label}</Link>
            ) : (
              <div key={g.label} className="relative" onMouseEnter={() => setDrop(g.label)} onMouseLeave={() => setDrop(null)}>
                <button type="button" aria-expanded={drop === g.label} aria-haspopup="true" onClick={() => setDrop(drop === g.label ? null : g.label)} className={`flex items-center gap-1 ${link}`}>
                  {g.label}<ChevronDown size={16} aria-hidden className={`transition ${drop === g.label ? 'rotate-180' : ''}`} />
                </button>
                {drop === g.label && (
                  <div className="absolute left-1/2 top-full z-10 w-72 -translate-x-1/2 pt-2">
                    <ul className="border-[3px] border-ink bg-white p-2 text-ink shadow-[6px_6px_0_#ff4a14]">
                      {g.items.map((it) => (<li key={it.href + it.label}><Link href={it.href} onClick={close} className="block px-3 py-2 hover:bg-volt"><span className="font-semibold">{it.label}</span>{it.desc && <span className="mt-0.5 block text-xs leading-snug text-muted">{it.desc}</span>}</Link></li>))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-2">
            <Link href="/apply" className="btn btn-primary hidden whitespace-nowrap !px-5 !py-2.5 sm:inline-flex">Apply Now</Link>
            <button type="button" className="rounded-none p-2 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="mt-2 max-h-[75vh] overflow-y-auto border-[3px] border-ink bg-white p-3 shadow-[6px_6px_0_#ff4a14] lg:hidden">
            {NAV.map((g) => g.href && g.items.length === 0 ? (
              <Link key={g.label} href={g.href} onClick={close} className="block border-b border-line py-3 font-display text-2xl uppercase">{g.label}</Link>
            ) : (
              <div key={g.label} className="border-b border-line last:border-0">
                <button type="button" aria-expanded={acc === g.label} onClick={() => setAcc(acc === g.label ? null : g.label)} className="flex w-full items-center justify-between py-3 font-display text-2xl uppercase">
                  {g.label}<ChevronDown size={18} aria-hidden className={acc === g.label ? 'rotate-180' : ''} />
                </button>
                {acc === g.label && <ul className="pb-3 pl-2">{g.items.map((it) => (<li key={it.href + it.label}><Link href={it.href} onClick={close} className="block py-2 text-sm">{it.label}</Link></li>))}</ul>}
              </div>
            ))}
            <div className="grid gap-2 pt-3"><Link href="/apply" onClick={close} className="btn btn-primary">Apply Now</Link><Link href="/contact" onClick={close} className="btn btn-outline">Contact</Link></div>
          </nav>
        )}
      </div>
    </header>
  )
}
