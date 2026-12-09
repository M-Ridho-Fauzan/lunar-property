import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ApartmentList } from '@/components/apartment-list'
import { publishedApartments } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'
import { getSitePolicy } from '@/lib/site-policy'

export const metadata = pageMetadata({
  path: siteConfig.routes.apartments,
  title: `Apartment catalog | ${siteConfig.name}`,
  description: 'Browse apartments by building and city, then review the space, guest capacity and rental options for each stay.'
})

export default function ApartmentsPage() {
  const prototype = getSitePolicy().mode === 'prototype'
  if (!publishedApartments.length && !prototype) notFound()

  return (
    <>
      <header className="catalog-intro">
        <Link className="text-link collection-link" href={siteConfig.routes.home}>← Home</Link>
        <div className="catalog-title">
          <h1 className="page-heading">The apartment catalog</h1>
          <p>{prototype
            ? 'Explore the demo collection. Each sample shows the space and rental terms. Inquiries stay on this device.'
            : 'Find each apartment’s location, layout and rental terms before making an inquiry.'}</p>
        </div>
      </header>
      <ApartmentList apartments={publishedApartments} heading="h2" prioritizeFirstCover />
    </>
  )
}
