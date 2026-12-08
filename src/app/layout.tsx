import type { Metadata } from 'next'
import { Anton, Inter } from 'next/font/google'
import './globals.css'
import { BRAND, SITE_URL, TAGLINE } from '@/data/site'

const display = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' })
const sans = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${BRAND} | Personal Trainer & Online Coach in London, Ontario`, template: '%s' },
  description: `${TAGLINE} Personal training in London, Ontario, online coaching worldwide, 12-week challenges, nutrition coaching and fascial stretch therapy with Samantha Joe. Apply for your free game plan call.`,
  openGraph: { siteName: BRAND, locale: 'en_CA', type: 'website' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
