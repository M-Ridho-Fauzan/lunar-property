import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { publishedApartments } from '@/lib/content'
import { getSitePolicy } from '@/lib/site-policy'

export const metadata: Metadata = { title: 'Apartments' }

export default function ApartmentsPage() {
  if (!publishedApartments.length && getSitePolicy().mode === 'production') notFound()

  return (
    <section className="content-stack">
      <h1 className="page-heading">Apartments</h1>
      {publishedApartments.length ? (
        <ul className="card-list">
          {publishedApartments.map(apartment => (
            <li className="editorial-card editorial-card--split" key={apartment.slug}>
              <div className="card-copy">
                <h2><Link href={apartment.permalink}>{apartment.title}</Link></h2>
                <p className="muted">{apartment.location.building}, {apartment.location.city}</p>
              </div>
              {apartment.demo && <span className="badge">Demo</span>}
            </li>
          ))}
        </ul>
      ) : <p>No apartments are available to preview.</p>}
    </section>
  )
}
