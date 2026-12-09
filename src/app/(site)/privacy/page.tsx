import { PageHero } from '@/components/ui'
import { BRAND, EMAIL } from '@/data/site'
import { meta } from '@/lib/seo'

export const metadata = meta('Privacy Policy | Samantha Joe Fitness', 'How Samantha Joe Fitness collects and uses your information.', '/privacy')

// TODO: DRAFT. Needs legal review before launch.
export default function Privacy() {
  return (
    <>
      <PageHero photo="/images/sam-demelo.jpg" photoPosition="center 28%" title="Privacy policy" eyebrow="Legal" crumbs={[{ name: 'Privacy' }]} />
      <section className="sec-panel"><div className="container-x prose-sjf max-w-3xl">
        <p>This draft policy explains how {BRAND} handles your information. It will be reviewed before launch.</p>
        <h2>What we collect</h2><p>When you apply, contact us or join our list we collect the details you give us: name, email, phone, goals and anything you choose to share. Our website may also use basic analytics and cookies.</p>
        <h2>How we use it</h2><p>To respond to your application, schedule calls and sessions, deliver coaching and send updates you asked for. We do not sell your personal information.</p>
        <h2>Your choices</h2><p>You can ask to see, correct or delete your information, or unsubscribe at any time, by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        <h2>Health information</h2><p>Information you share in intake forms is used only to coach you safely and is kept confidential.</p>
      </div></section>
    </>
  )
}
