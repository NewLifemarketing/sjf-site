'use client'
import { useEffect, useState } from 'react'
import { BookButton } from '@/components/BookButton'

/** Live countdown to the challenge start. Renders nothing on the server so there is no hydration mismatch. */
export function Countdown({ to, dark = false }: { to: string; dark?: boolean }) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    const first = setTimeout(tick, 0)
    const t = setInterval(tick, 1000)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [])
  const end = new Date(to).getTime()
  if (now === null || now >= end) return <div className="h-[68px]" aria-hidden />
  let s = Math.floor((end - now) / 1000)
  const parts = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor((s %= 86400) / 3600)], ['Min', Math.floor((s %= 3600) / 60)], ['Sec', s % 60]] as const
  return (
    <div className="flex gap-2" role="timer" aria-label="Time until the challenge starts">
      {parts.map(([l, v]) => (
        <div key={l} className={`min-w-[62px] rounded-[10px] px-2 py-2 text-center ${dark ? 'bg-white/10 text-white' : 'bg-cream text-ink'}`}>
          <p className="font-display text-2xl font-extrabold tabular-nums leading-none">{String(v).padStart(2, '0')}</p>
          <p className={`mt-1 text-[.65rem] font-bold uppercase tracking-wider ${dark ? 'text-white/70' : 'text-muted'}`}>{l}</p>
        </div>
      ))}
    </div>
  )
}

/** Booking bar pinned to the bottom of the screen on phones once the hero button has scrolled away. */
export function StickyBookBar({ note }: { note: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => { const on = () => setShow(window.scrollY > 650); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on) }, [])
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 backdrop-blur transition-transform md:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="flex items-center gap-3">
        <p className="flex-1 text-xs font-semibold leading-snug">{note}</p>
        <BookButton className="!px-4 !py-3" />
      </div>
    </div>
  )
}
