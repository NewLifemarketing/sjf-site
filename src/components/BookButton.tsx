import Link from 'next/link'
import { BOOK_HREF, BOOK_LABEL } from '@/data/site'

/** The one call to action: light blue, always goes to booking a free game plan call. */
export function BookButton({ className = '', onClick }: { className?: string; onClick?: () => void }) {
  return <Link href={BOOK_HREF} onClick={onClick} className={`btn btn-primary ${className}`}>{BOOK_LABEL}</Link>
}
