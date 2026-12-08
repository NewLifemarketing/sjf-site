import Image from 'next/image'
import Link from 'next/link'
import { CtaBand, FaqList, JsonLd, PageHero } from '@/components/ui'
import { fmtDate, type Post } from '@/data/blog'
import { articleLd, breadcrumbLd, faqLd } from '@/lib/seo'

export function PostIndex({ posts }: { posts: Post[] }) {
  const [first, ...rest] = posts
  return (
    <section className="py-14">
      <div className="container-x">
        <Link href={`/blog/${first.slug}`} className="card group grid overflow-hidden transition hover:border-ember lg:grid-cols-2">
          <div className="relative aspect-[16/10] lg:aspect-auto"><Image src={first.image} alt="" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: first.pos }} /></div>
          <div className="p-8"><p className="eyebrow">Latest · {first.category} · {first.readMin} min read</p><h2 className="mt-2 text-4xl group-hover:text-ember">{first.title}</h2><p className="mt-3 text-muted">{first.excerpt}</p><p className="mt-4 text-sm text-muted">{fmtDate(first.date)}</p><span className="mt-4 inline-block font-display font-bold uppercase text-ember">Read more →</span></div>
        </Link>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card group overflow-hidden transition hover:border-ember">
              <div className="relative aspect-[16/10]"><Image src={p.image} alt="" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" style={{ objectPosition: p.pos }} /></div>
              <div className="p-5"><p className="eyebrow">{p.category} · {p.readMin} min</p><h3 className="mt-2 text-xl group-hover:text-ember">{p.title}</h3><p className="mt-2 text-sm text-muted">{p.excerpt}</p><p className="mt-3 text-xs text-muted">{fmtDate(p.date)}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PostView({ p, all }: { p: Post; all: Post[] }) {
  const related = p.related.map((s) => all.find((x) => x.slug === s)).filter((x): x is Post => !!x)
  return (
    <>
      <PageHero eyebrow={`${p.category} · ${p.readMin} min read`} title={p.title} intro={p.excerpt} crumbs={[{ name: 'Blog', href: '/blog' }, { name: p.category }]} seed={p.slug} avoid={p.image} />
      <article className="py-14"><div className="container-x grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-sm text-muted">By {p.author} · <time dateTime={p.date}>{fmtDate(p.date)}</time></p>
          <div className="relative mt-4 aspect-[16/9] overflow-hidden border-[3px] border-ink shadow-[6px_6px_0_#0a0a0a]"><Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" style={{ objectPosition: p.pos }} /></div>
          <div className="prose-sjf mt-8">
            {p.body.map((b, i) => (<section key={i}>{b.h && <h2>{b.h}</h2>}{b.p?.map((t) => (<p key={t}>{t}</p>))}{b.ul && (<ul>{b.ul.map((x) => (<li key={x}>{x}</li>))}</ul>)}{b.ol && (<ol>{b.ol.map((x) => (<li key={x}>{x}</li>))}</ol>)}</section>))}
          </div>
          <p className="mt-6 text-xs text-muted">General fitness education only. Not medical advice. Speak with your doctor before starting a new training or nutrition program.</p>
          <p className="mt-8"><Link href="/blog" className="font-display text-lg font-bold uppercase text-ember hover:underline">← All posts</Link></p>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-40 lg:self-start">
          <div className="card p-6"><p className="eyebrow">Work with Sam</p><p className="mt-2 text-muted">Get a plan built for your body. Apply and book a free game plan call.</p><div className="mt-4 grid gap-2"><Link href="/apply" className="btn btn-primary w-full">Apply for coaching</Link><Link href="/services" className="btn btn-dark w-full">See all services</Link></div></div>
          {related.length > 0 && (<div className="card p-6"><p className="eyebrow">Keep reading</p><ul className="mt-3 space-y-3">{related.map((r) => (<li key={r.slug}><Link href={`/blog/${r.slug}`} className="font-semibold hover:text-ember">{r.title}</Link></li>))}</ul></div>)}
        </aside>
      </div></article>
      <FaqList faqs={p.faqs} />
      <CtaBand title="Questions? Just ask."><Link href="/contact" className="btn btn-primary">Contact Sam</Link></CtaBand>
      <JsonLd data={[articleLd(p), faqLd(p.faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }])]} />
    </>
  )
}
