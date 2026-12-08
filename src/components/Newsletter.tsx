'use client'
import { EMAIL } from '@/data/site'

// No backend yet: composes an email to the studio inbox. Swap for a GoHighLevel form/webhook before launch.
export function Newsletter() {
  return (
    <form
      className="mt-8 max-w-sm rounded-none border border-line bg-white p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault()
        const email = new FormData(e.currentTarget).get('email')
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Newsletter signup')}&body=${encodeURIComponent(`Please add me to Sam's newsletter: ${email}`)}`
      }}
    >
      <p className="font-display text-2xl font-extrabold uppercase leading-none">Join the SJF list</p>
      <p className="mt-2 text-sm text-muted">Training tips, new posts and first dibs on challenges from Sam. No spam.</p>
      <div className="mt-4 flex gap-2">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="Your email" className="min-w-0 flex-1 rounded-none border border-line bg-white px-4 py-2.5 text-sm focus:border-ember" />
        <button type="submit" className="btn btn-primary !px-5 !py-2.5">Join</button>
      </div>
    </form>
  )
}
