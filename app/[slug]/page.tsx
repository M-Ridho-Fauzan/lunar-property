import { notFound } from 'next/navigation'

import { MDXContent } from '@/components/mdx-content'
import { getPageBySlug, publishedPages } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

type Props = {
  params: Promise<{ slug: string }>
}

export default async function PagePage({ params }: Props) {
  const { slug } = await params
  const page = getPageBySlug(slug)
  if (page == null) notFound()

  return (
    <article className="content-stack">
      <h1 className="page-heading">{page.title}</h1>
      <div className="prose editorial-prose">
        <MDXContent code={page.body} name="props for mdx" />
      </div>
    </article>
  )
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const page = getPageBySlug(slug)
  if (page == null) notFound()
  return pageMetadata({
    path: page.permalink,
    title: page.title,
    description: page.description
  })
}

export function generateStaticParams() {
  return publishedPages.map(page => ({ slug: page.slug }))
}
