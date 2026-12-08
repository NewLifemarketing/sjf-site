import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostView } from '@/components/PostPages'
import { POSTS } from '@/data/blog'
import { meta } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = POSTS.find((x) => x.slug === slug)
  return p ? meta(`${p.title} | Samantha Joe Fitness`, p.excerpt, `/blog/${p.slug}`, p.image) : {}
}
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = POSTS.find((x) => x.slug === slug)
  if (!p) notFound()
  return <PostView p={p} all={POSTS} />
}
