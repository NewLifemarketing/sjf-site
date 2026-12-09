import fs from 'node:fs'
import path from 'node:path'
import { CHALLENGE_NAME } from '@/data/site'

// Shows the New Year challenge ad. Drop the file at public/videos/ny-ad.mp4 (and optional public/videos/ny-ad-poster.jpg).
// Renders nothing until the file exists, so the site never shows a broken player.
const has = (f: string) => fs.existsSync(path.join(process.cwd(), 'public', 'videos', f))

export function AdVideo({ className = '' }: { className?: string }) {
  if (!has('ny-ad.mp4')) return null
  return (
    <figure className={`mx-auto w-full max-w-sm ${className}`}>
      <video controls preload="metadata" playsInline poster={has('ny-ad-poster.jpg') ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/videos/ny-ad-poster.jpg` : undefined} className="aspect-[9/16] w-full rounded-[10px] bg-ink object-cover shadow-xl" aria-label={`${CHALLENGE_NAME} challenge ad`}>
        <source src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/videos/ny-ad.mp4`} type="video/mp4" />
      </video>
      <figcaption className="mt-2 text-center text-sm text-muted">{CHALLENGE_NAME}: 12-week online challenge</figcaption>
    </figure>
  )
}
