import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { InquiryPreview } from '@/app/prototype/inquiry/inquiry-preview'
import { RentalOptions } from '@/components/rental-options'
import { MDXContent } from '@/components/mdx-content'
import { MediaFigure } from '@/components/media-figure'
import { getApartmentBySlug, publishedApartments } from '@/lib/content'
import { getSitePolicy } from '@/lib/site-policy'

export const dynamicParams = false

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return publishedApartments.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const apartment = getApartmentBySlug((await params).slug)
  if (!apartment) notFound()
  return {
    title: apartment.seo?.title ?? apartment.title,
    description: apartment.seo?.description
  }
}

export default async function ApartmentPage({ params }: Props) {
  const apartment = getApartmentBySlug((await params).slug)
  if (!apartment) notFound()

  return (
    <article className="editorial-grid">
      <div className="content-stack">
        <header className="page-intro">
          <Link className="text-link collection-link" href="/apartemen">← Apartment catalog</Link>
          <h1 className="page-heading">{apartment.title}</h1>
          {apartment.demo && <span className="badge">Demo apartment</span>}
          <p>{apartment.location.building}, {apartment.location.city}</p>
        </header>
        <dl className="fact-list">
          <div><dt>Room type</dt><dd>{apartment.roomType}</dd></div>
          <div><dt>Floor area</dt><dd>{apartment.areaSqm} m²</dd></div>
          <div><dt>Capacity</dt><dd>Up to {apartment.maxGuests} guests</dd></div>
        </dl>
        <div className="prose editorial-prose">
          <MDXContent code={apartment.body} />
        </div>
        <section className="rental-options">
          <h2>Rental options</h2>
          <RentalOptions options={apartment.rentalOptions} />
        </section>
        {getSitePolicy().mode === 'prototype' && (
          <details className="unit-inquiry" id="inquiry">
            <summary>Preview an inquiry for {apartment.title}</summary>
            <p className="muted">This prototype keeps your message on this device.</p>
            <InquiryPreview apartmentTitle={apartment.title} />
          </details>
        )}
      </div>
      <div className="media-gallery">
        {apartment.images.map(({ image, alt, credit }, index) => (
          <MediaFigure
            key={`${image.src}-${index}`}
            image={image}
            alt={alt}
            caption={credit}
            sizes={index === 0
              ? '(min-width: 90rem) 34rem, (min-width: 56rem) 42vw, 100vw'
              : '(min-width: 90rem) 17rem, (min-width: 56rem) 21vw, 100vw'}
          />
        ))}
      </div>
    </article>
  )
}
