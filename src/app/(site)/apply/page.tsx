import { ApplyForm } from '@/components/ApplyForm'
import { FaqList, JsonLd, PageHero } from '@/components/ui'
import { FAQ_GENERAL } from '@/data/faqs'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Apply for Coaching | Samantha Joe Fitness, London, Ontario', 'Apply for in-person, online or hybrid coaching with Samantha Joe. Applying leads to a free 15 to 30 minute game plan call.', '/apply')

export default function Apply() {
  return (
    <>
      <PageHero photo="/images/sam-portrait.jpg" photoPosition="center 22%" tall eyebrow="Book a free call" title="Let’s build your game plan" intro="Tell Sam about your goal and why now. She will reach out for a free 15 to 30 minute game plan call (or a meeting at the gym if you’re local), then you choose a package." crumbs={[{ name: 'Apply' }]} />
      <section className="sec-panel"><div className="container-x grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <ApplyForm />
        <div className="prose-sjf">
          <h2>What happens next</h2>
          <ol>
            <li>You apply (or DM Sam a keyword on Instagram).</li>
            <li>Sam asks a few questions about your goal and why now.</li>
            <li>Free game plan call by Zoom, or in person at the gym.</li>
            <li>You choose a package and Sam sends your invoice.</li>
            <li>Welcome email: sign the client agreement and waiver, fill in your intake form, book your onboarding call within 48 hours.</li>
            <li>Onboarding call, then Sam builds your training program and meal plan. Your first in-person session includes a movement assessment.</li>
          </ol>
          <p>Prefer to talk first? Call or text <a href="tel:+12263789199">226-378-9199</a>.</p>
        </div>
      </div></section>
      <FaqList faqs={FAQ_GENERAL.slice(0, 6)} />
      <JsonLd data={[faqLd(FAQ_GENERAL.slice(0, 6)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Apply', path: '/apply' }])]} />
    </>
  )
}
