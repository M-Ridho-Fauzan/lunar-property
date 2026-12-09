import type { Metadata } from 'next'

import { publishedApartments, publishedPages, publishedPosts } from '@/lib/content'
import { siteConfig } from '@/lib/site-config'
import { getSitePolicy } from '@/lib/site-policy'

const policy = getSitePolicy()
const hasPublishedContent = publishedApartments.length || publishedPages.length || publishedPosts.length

export const indexableOrigin = policy.mode === 'production' && hasPublishedContent ? policy.origin : null

export const indexablePaths = [
  siteConfig.routes.home,
  ...(publishedApartments.length ? [siteConfig.routes.apartments] : []),
  ...[...publishedApartments, ...publishedPages, ...publishedPosts].map(record => record.permalink)
]

export function pageMetadata({
  path,
  title,
  description,
  image,
  type = 'website'
}: {
  path: string
  title: string
  description?: string
  image?: { src: string; width: number; height: number; alt?: string }
  type?: 'website' | 'article'
}): Metadata {
  if (!indexableOrigin) return { title, description }

  const url = new URL(path, indexableOrigin)
  const images = image && [{
    url: new URL(image.src, indexableOrigin),
    width: image.width,
    height: image.height,
    alt: image.alt
  }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      images
    },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images }
  }
}
