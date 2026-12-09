import Link from 'next/link'
import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { AREAS } from '@/data/areas'
import { FAQ_AREAS } from '@/data/faqs'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Service Areas | Personal Trainer in London, Komoka, Arva & Online', 'In-person personal training at DeMelo Fitness in London, Ontario for clients in London, Komoka, Arva and nearby, plus online coaching across Canada and worldwide.', '/service-areas')

export default function ServiceAreas() {
  const inP = AREAS.filter((a) => a.mode === 'in-person')
  const rem = AREAS.filter((a) => a.mode === 'remote')
  return (
    <>
      <PageHero photo="/images/sam-demelo.jpg" photoPosition="center 28%" eyebrow="Service areas" title="London, nearby and online" intro="In-person sessions happen at DeMelo Fitness in London. Online coaching works anywhere in Canada and worldwide." crumbs={[{ name: 'Service Areas' }]} />
      <section className="sec-panel"><div className="container-x">
        <h2 className="text-4xl">In person: London and nearby</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{inP.map((a) => (<Link key={a.slug} href={`/service-areas/${a.slug}`} className="card p-5 transition hover:border-ember"><h3 className="text-2xl">{a.name}</h3><p className="text-sm text-muted">{a.region}{a.km ? ` · ${a.km} km` : ''}</p></Link>))}</div>
        <h2 className="mt-14 text-4xl">Online coaching</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{rem.map((a) => (<Link key={a.slug} href={`/service-areas/${a.slug}`} className="card p-5 transition hover:border-ember"><h3 className="text-2xl">{a.name}</h3><p className="text-sm text-muted">{a.region}</p></Link>))}</div>
      </div></section>
      <FaqList faqs={FAQ_AREAS} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_AREAS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Service Areas', path: '/service-areas' }])]} />
    </>
  )
}
