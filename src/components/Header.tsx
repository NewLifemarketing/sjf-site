'use client'
import { ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { BookButton } from '@/components/BookButton'
import { BRAND, NAV, SOCIAL } from '@/data/site'

const EXTRA = [{ label: 'Results', href: '/results' }, { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' }]


export function SocialIcon({ name, size = 20 }: { name: string; size?: number }) {
  if (name === 'Instagram') return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>)
  if (name === 'Facebook') return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2C6.5 2 2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12c0-5.5-4.5-10-10-10z" /></svg>)
  return null
}

/** Main menu: a white rounded card that floats over the top photo and stays at the top while scrolling. Heroes pull up under it with -mt-[88px]. */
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
  const link = 'whitespace-nowrap py-2 font-display text-[.82rem] font-bold uppercase tracking-[.04em] hover:text-sky-deep'

  return (
    <header className="sticky top-0 z-50 h-[88px] py-2.5">
      <div ref={ref} className="mx-auto w-[calc(100%-2rem)] max-w-[75rem] rounded-2xl border border-[#e4e7ec] bg-white px-5 shadow-[0_6px_24px_rgba(13,13,20,.1)]">
        <div className="flex h-[66px] items-center justify-between gap-6">
          <div className="flex items-center gap-7">
            <Link href="/" onClick={close} className="flex shrink-0 items-center" aria-label={`${BRAND} home`}>
              <Image src="/images/logo-white.png" alt={`${BRAND} logo`} width={439} height={186} className="h-9 w-auto invert" priority />
            </Link>
            <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
              {NAV.map((g) => g.href && g.items.length === 0 ? (
                <Link key={g.label} href={g.href} className={link}>{g.label}</Link>
              ) : (
                <div key={g.label} className="relative" onMouseEnter={() => setDrop(g.label)} onMouseLeave={() => setDrop(null)}>
                  <button type="button" aria-expanded={drop === g.label} aria-haspopup="true" onClick={() => setDrop(drop === g.label ? null : g.label)} className={`flex items-center gap-1 ${link}`}>
                    {g.label}<ChevronDown size={14} aria-hidden className={`transition ${drop === g.label ? 'rotate-180' : ''}`} />
                  </button>
                  {drop === g.label && (
                    <div className="absolute left-0 top-full z-10 w-72 pt-2">
                      <ul className="rounded-[10px] bg-white p-2 shadow-[0_10px_30px_rgba(0,0,0,.12)]">
                        {g.items.map((it) => (<li key={it.href + it.label}><Link href={it.href} onClick={close} className="block rounded-md px-3 py-2 hover:bg-cream"><span className="text-sm font-semibold">{it.label}</span>{it.desc && <span className="mt-0.5 block text-xs leading-snug text-muted">{it.desc}</span>}</Link></li>))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
              {EXTRA.map((l) => (<Link key={l.href} href={l.href} className={link}>{l.label}</Link>))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <ul className="hidden items-center gap-3 sm:flex">
              {SOCIAL.map((s) => (<li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${BRAND} on ${s.name}`} className={`hover:opacity-75 ${s.name === 'Facebook' ? 'text-[#1877f2]' : 'text-[#d62976]'}`}><SocialIcon name={s.name} /></a></li>))}
            </ul>
            <BookButton className="whitespace-nowrap px-3 py-2.5 text-[.7rem] sm:px-5 sm:text-[.82rem]" />
            <button type="button" className="p-2 xl:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="max-h-[75vh] overflow-y-auto border-t border-line pb-4 xl:hidden">
            {NAV.map((g) => g.href && g.items.length === 0 ? (
              <Link key={g.label} href={g.href} onClick={close} className="block border-b border-line py-3 font-display text-sm font-bold uppercase">{g.label}</Link>
            ) : (
              <div key={g.label} className="border-b border-line">
                <button type="button" aria-expanded={acc === g.label} onClick={() => setAcc(acc === g.label ? null : g.label)} className="flex w-full items-center justify-between py-3 font-display text-sm font-bold uppercase">
                  {g.label}<ChevronDown size={16} aria-hidden className={acc === g.label ? 'rotate-180' : ''} />
                </button>
                {acc === g.label && <ul className="pb-3 pl-2">{g.items.map((it) => (<li key={it.href + it.label}><Link href={it.href} onClick={close} className="block py-2 text-sm">{it.label}</Link></li>))}</ul>}
              </div>
            ))}
            {EXTRA.map((l) => (<Link key={l.href} href={l.href} onClick={close} className="block border-b border-line py-3 font-display text-sm font-bold uppercase">{l.label}</Link>))}
            <div className="flex items-center gap-4 pt-4"><BookButton onClick={close} className="flex-1" />{SOCIAL.map((s) => (<a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${BRAND} on ${s.name}`}><SocialIcon name={s.name} size={24} /></a>))}</div>
          </nav>
        )}
      </div>
    </header>
  )
}
