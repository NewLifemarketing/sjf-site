import type { Metadata } from 'next'
import { NO_INDEX } from '@/lib/indexing'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { MetaPixel } from '@/components/MetaPixel'
import { BRAND, SITE_URL, TAGLINE } from '@/data/site'

const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--font-jakarta' })
const sans = Inter({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(NO_INDEX ? { robots: { index: false, follow: false } } : {}),
  title: { default: `${BRAND} | Personal Trainer & Online Coach in London, Ontario`, template: '%s' },
  description: `${TAGLINE} Personal training in London, Ontario, online coaching worldwide, 12-week challenges, nutrition coaching and fascial stretch therapy with Samantha Joe. Apply for your free game plan call.`,
  openGraph: { siteName: BRAND, locale: 'en_CA', type: 'website' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${display.variable} ${sans.variable}`}>
      <head><MetaPixel /></head>
      <body>{children}</body>
    </html>
  )
}
