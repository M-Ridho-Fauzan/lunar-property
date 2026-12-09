import Link from 'next/link'

import { siteConfig } from '@/lib/site-config'

export default function NotFound() {
  return (
    <section className="page-intro">
      <h1 className="page-heading">Page not found</h1>
      <p>The page may have moved or been removed.</p>
      <Link className="text-link" href={siteConfig.routes.home}>Return to home</Link>
    </section>
  )
}
