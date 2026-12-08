import { NextResponse } from 'next/server'

// Emails every application/contact submission to the studio via Resend (https://resend.com).
// Needs RESEND_API_KEY. APPLY_TO / APPLY_FROM are optional overrides. Replaced by GoHighLevel once GHL_FORM_ID is set.
export const runtime = 'nodejs'

const TO = process.env.APPLY_TO ?? 'samanthajoefitness@gmail.com'
const FROM = process.env.APPLY_FROM ?? 'SJF Website <onboarding@resend.dev>'
const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function POST(req: Request) {
  let data: Record<string, unknown>
  try { data = await req.json() } catch { return NextResponse.json({ ok: false }, { status: 400 }) }
  if (clean(data.website)) return NextResponse.json({ ok: true }) // honeypot
  const name = clean(data.name, 120), phone = clean(data.phone, 40), email = clean(data.email, 200)
  const interest = clean(data.interest, 120), goal = clean(data.goal), why = clean(data.why), page = clean(data.page, 300)
  if (!name || !email) return NextResponse.json({ ok: false, error: 'missing' }, { status: 400 })
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return NextResponse.json({ ok: false, error: 'email' }, { status: 400 })
  const key = process.env.RESEND_API_KEY
  if (!key) return NextResponse.json({ ok: false, error: 'not-configured' }, { status: 503 })
  const rows: [string, string][] = [['Name', name], ['Phone', phone || 'not given'], ['Email', email], ['Interested in', interest || 'not sure'], ['Goal', goal || '-'], ['Why now', why || '-']]
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), page ? `\nSent from: ${page}` : ''].join('\n')
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px"><h2>New coaching application</h2><table cellpadding="4">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>${page ? `<p style="color:#777;font-size:12px">Sent from ${esc(page)}</p>` : ''}</div>`
  const res = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject: `New application: ${interest || 'General'} (${name})`, text, html }) })
  if (!res.ok) return NextResponse.json({ ok: false, error: 'send-failed' }, { status: 502 })
  return NextResponse.json({ ok: true })
}
