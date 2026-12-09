import { PageHero } from '@/components/ui'
import { BRAND } from '@/data/site'
import { meta } from '@/lib/seo'

export const metadata = meta('Terms | Samantha Joe Fitness', 'Terms of use, cancellation, payment and refund policies for Samantha Joe Fitness.', '/terms')

// TODO: DRAFT built from Sam's questionnaire. Her New Client Agreement and Liability Waiver govern clients. Needs legal review.
export default function Terms() {
  return (
    <>
      <PageHero photo="/images/sam-demelo.jpg" photoPosition="center 28%" title="Terms" eyebrow="Legal" crumbs={[{ name: 'Terms' }]} />
      <section className="sec-panel"><div className="container-x prose-sjf max-w-3xl">
        <p>These draft terms summarize how {BRAND} works. Every client also signs a New Client Agreement and a Liability Waiver.</p>
        <h2>In-person training</h2><ul><li>24 hours’ notice is required to cancel, or the session is charged.</li><li>Packages run 3 months. Sessions not used within 5 months are forfeited, unless an extension is agreed ahead of time.</li></ul>
        <h2>Online coaching and challenges</h2><ul><li>You can pause for up to 4 weeks total for travel or illness.</li><li>No refunds. On a payment plan, you can stop future payments with notice.</li><li>Check-ins are the client’s responsibility.</li></ul>
        <h2>Workshops</h2><p>Workshop payments are non-refundable.</p>
        <h2>Payment</h2><p>Pay in full up front, or bi-weekly or monthly. Payment is by e-transfer. Taxes apply where noted.</p>
        <h2>Health disclaimer</h2><p>Content is general fitness education and not medical advice. Consult your doctor before starting any training or nutrition program. Individual results vary.</p>
      </div></section>
    </>
  )
}
