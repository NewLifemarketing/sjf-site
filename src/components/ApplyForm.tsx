'use client'
import Script from 'next/script'
import { useState } from 'react'
import { EMAIL, GHL_FORM_ID, GHL_FORM_NAME, PHONE, SERVICES } from '@/data/site'

// If GHL_FORM_ID is set, embeds the GoHighLevel form (do not restyle, consent wording lives in GHL).
// Otherwise a native form posts to /api/apply, which emails the studio (needs RESEND_API_KEY) and falls back to mailto.
export function ApplyForm({ interest }: { interest?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'mailto' | 'error'>('idle')

  if (GHL_FORM_ID) {
    return (
      <div className="card overflow-hidden p-2 sm:p-4" style={{ minHeight: 910 }}>
        <iframe src={`https://api.leadconnectorhq.com/widget/form/${GHL_FORM_ID}`} style={{ width: '100%', height: '100%', minHeight: 910, border: 'none', borderRadius: 8 }} id={`inline-${GHL_FORM_ID}`} data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-activation-type="alwaysActivated" data-deactivation-type="neverDeactivate" data-form-name={GHL_FORM_NAME} data-height="910" data-layout-iframe-id={`inline-${GHL_FORM_ID}`} data-form-id={GHL_FORM_ID} data-cookie-consent="true" data-cookie-consent-provider="auto" title={GHL_FORM_NAME} />
        <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
      </div>
    )
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data = Object.fromEntries(fd.entries()) as Record<string, string>
    data.page = window.location.pathname
    setState('sending')
    try {
      const r = await fetch('/api/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (r.ok) { setState('done'); return }
      if (r.status === 503) {
        const body = `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nInterested in: ${data.interest}\nGoal: ${data.goal}\nWhy now: ${data.why}`
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Coaching application')}&body=${encodeURIComponent(body)}`
        setState('mailto'); return
      }
      setState('error')
    } catch { setState('error') }
  }

  if (state === 'mailto') return <div className="card p-8"><p className="eyebrow">One more step</p><h3 className="mt-2 text-3xl">Hit send in your email app.</h3><p className="mt-3 text-muted">Your details are filled in, so just press send. If nothing opened, email {EMAIL} or call or text {PHONE}.</p></div>
  if (state === 'done') return <div className="card p-8"><p className="eyebrow">Thank you</p><h3 className="mt-2 text-3xl">Application received.</h3><p className="mt-3 text-muted">Sam will reach out with a few questions about your goal and why now, then book your free game plan call.</p></div>

  const input = 'mt-1 w-full rounded-[10px] border border-line bg-white px-4 py-3 text-base focus:border-ember'
  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
      <div className="absolute -left-[9999px]" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Full name<input name="name" required autoComplete="name" className={input} /></label>
        <label className="text-sm font-semibold">Phone<input name="phone" type="tel" required autoComplete="tel" className={input} /></label>
      </div>
      <label className="block text-sm font-semibold">Email<input name="email" type="email" required autoComplete="email" className={input} /></label>
      <label className="block text-sm font-semibold">I’m interested in
        <select name="interest" defaultValue={interest ?? ''} className={input}>
          <option value="">Not sure yet, help me choose</option>
          <option>12-Week Challenge</option>
          {SERVICES.map((s) => (<option key={s.slug}>{s.name}</option>))}
        </select>
      </label>
      <label className="block text-sm font-semibold">What is your main goal?<textarea name="goal" rows={3} className={input} /></label>
      <label className="block text-sm font-semibold">Why now?<textarea name="why" rows={3} className={input} /></label>
      {state === 'error' && <p role="alert" className="text-sm font-semibold text-ember-deep">Something went wrong. Please try again, or email {EMAIL}.</p>}
      <button type="submit" disabled={state === 'sending'} className="btn btn-primary w-full">{state === 'sending' ? 'Sending…' : 'Book my free call'}</button>
      <p className="text-xs text-muted">Applying leads to a free 15 to 30 minute game plan call. No pressure, no pitch.</p>
    </form>
  )
}
