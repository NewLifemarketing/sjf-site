import { Phone } from 'lucide-react'
import { BookButton } from '@/components/BookButton'
import { PHONE, PHONE_HREF } from '@/data/site'

// Sits beside the FAQ: the booking button plus Sam's phone number (replaced the unconnected email-list signup).
export function QuickContact() {
  return (
    <div className="mt-8 max-w-sm rounded-[14px] bg-cream p-5">
      <p className="font-display text-2xl font-extrabold leading-tight">Still have questions?</p>
      <p className="mt-2 text-sm text-muted">Book a free 15 to 30 minute call with Sam, or give her a call or text.</p>
      <BookButton className="mt-4 w-full" />
      <a href={PHONE_HREF} className="mt-3 flex items-center justify-center gap-2 font-display font-bold hover:text-sky-deep">
        <Phone size={18} aria-hidden /> {PHONE}
      </a>
    </div>
  )
}
