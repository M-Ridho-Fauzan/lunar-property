import type { MetadataRoute } from 'next'

import { indexableOrigin } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(indexableOrigin && { sitemap: new URL('/sitemap.xml', indexableOrigin).href })
  }
}
