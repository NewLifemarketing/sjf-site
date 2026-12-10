'use client'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import type { ResultPhoto } from '@/data/results'

const FILTERS = [{ k: 'all', l: 'All' }, { k: 'women', l: 'Women' }, { k: 'men', l: 'Men' }] as const
const alt = (p: ResultPhoto) => `Samantha Joe Fitness client before and after, ${p.view} view`

/** Masonry gallery of before-and-after photos (no cropping, so both halves always show) with a Women/Men filter and a lightbox. */
export function ResultsGallery({ photos, limit, labels }: { photos: ResultPhoto[]; limit?: number; labels?: boolean }) {
  const [filter, setFilter] = useState<'all' | 'women' | 'men'>('all')
  const [open, setOpen] = useState<number | null>(null)
  const list = photos.filter((p) => filter === 'all' || p.who === filter).slice(0, limit)
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, step])

  const cur = open === null ? null : list[open]
  return (
    <div>
      {!limit && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter results">
          {FILTERS.map((f) => (
            <button key={f.k} type="button" aria-pressed={filter === f.k} onClick={() => setFilter(f.k)} className={`rounded-full px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${filter === f.k ? 'bg-ink text-white' : 'bg-cream hover:bg-cream-2'}`}>
              {f.l} <span className="opacity-60">({photos.filter((p) => f.k === 'all' || p.who === f.k).length})</span>
            </button>
          ))}
        </div>
      )}
      {/* labels mode: even grid (photos of different shapes sit on white in equal tiles) so rows line up */}
      <ul className={labels ? 'grid grid-cols-2 gap-3 lg:grid-cols-4' : `${limit ? '' : 'mt-6'} columns-2 gap-3 md:columns-3 lg:columns-4`}>
        {list.map((p, i) => (
          <li key={p.src} className={labels ? '' : 'mb-3 break-inside-avoid'}>
            <button type="button" onClick={() => setOpen(i)} className={`group block w-full overflow-hidden rounded-[10px] ${labels ? 'bg-white' : 'bg-cream'}`} aria-label={`Enlarge: ${alt(p)}`}>
              <Image src={p.src} alt={alt(p)} width={p.w} height={p.h} sizes="(min-width:1024px) 22vw, (min-width:768px) 30vw, 46vw" className={`w-full transition duration-300 group-hover:scale-[1.02] ${labels ? 'aspect-[4/5] object-contain' : 'h-auto'}`} />
            </button>
            {labels && <div className="mt-1.5 flex justify-around font-display text-xs font-bold uppercase tracking-wider text-muted" aria-hidden><span>Before</span><span>After</span></div>}
          </li>
        ))}
      </ul>

      {cur && (
        <div role="dialog" aria-modal="true" aria-label="Client result" className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" onClick={() => setOpen(null)}>
          <div className="relative max-h-full w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <Image src={cur.src} alt={alt(cur)} width={cur.w} height={cur.h} sizes="(min-width:768px) 768px, 100vw" className="mx-auto h-auto max-h-[85vh] w-auto rounded-[10px]" />
            <p className="mt-3 text-center text-sm text-white/70">{open! + 1} of {list.length} · Individual results vary</p>
          </div>
          <button type="button" onClick={() => setOpen(null)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Close"><X /></button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Previous"><ChevronLeft /></button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Next"><ChevronRight /></button>
        </div>
      )}
    </div>
  )
}
