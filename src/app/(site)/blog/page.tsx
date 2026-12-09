import { DefaultCta, FaqList, JsonLd, PageHero } from '@/components/ui'
import { PostIndex } from '@/components/PostPages'
import { POSTS } from '@/data/blog'
import { FAQ_BLOG } from '@/data/faqs'
import { breadcrumbLd, faqLd, meta } from '@/lib/seo'

export const metadata = meta('Fitness, Nutrition & Mindset Blog | Samantha Joe Fitness', 'Training, nutrition, mindset and mobility posts from Samantha Joe, personal trainer and online coach in London, Ontario.', '/blog')

export default function Blog() {
  return (
    <>
      <PageHero photo="/images/sam-bar.jpg" photoPosition="center 30%" eyebrow="The SJF blog" title="Train smarter. Eat better. Be real." intro="Straight talk on training, nutrition, mindset and mobility from Sam. New posts regularly." crumbs={[{ name: 'Blog' }]} />
      <PostIndex posts={POSTS} />
      <FaqList faqs={FAQ_BLOG} />
      <DefaultCta />
      <JsonLd data={[faqLd(FAQ_BLOG), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])]} />
    </>
  )
}
