import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ApartmentList } from '@/components/apartment-list'
import { StaySearch } from '@/components/stay-search'
import { publishedApartments, publishedPosts } from '@/lib/content'
import { getSitePolicy } from '@/lib/site-policy'

import facade from './moonlit-facade.webp'

export const metadata: Metadata = {
  title: 'Lunar Property | Apartment stays',
  description: 'Explore the Lunar Property apartment collection by location, room size and rental terms.'
}

export default function Home() {
  const prototype = getSitePolicy().mode === 'prototype'
  const showCatalog = prototype || publishedApartments.length > 0

  return (
    <>
      <section className="landing-hero" aria-labelledby="landing-title">
        <Image className="hero-art" src={facade} sizes="(min-width: 90rem) 90rem, 100vw" preload alt="" />
        <div className="hero-copy">
          <h1 id="landing-title">A place to<br /><em>come home to.</em></h1>
          <p>Explore the Lunar Property collection by location, room size and length of stay. Find the details you need before you inquire.</p>
          {showCatalog && <Link className="button button--primary" href="/apartemen">Explore apartments <span aria-hidden="true">→</span></Link>}
        </div>
        <span className="hero-caption">Architectural illustration</span>
      </section>
      {showCatalog && <StaySearch apartments={publishedApartments.map(({ title, permalink, demo, maxGuests, rentalOptions }) => ({
        title, permalink, demo, maxGuests,
        nightlyOptions: rentalOptions.filter(({ unit, enabled }) => unit === 'night' && enabled)
          .map(({ minDuration, maxDuration }) => ({ minDuration, maxDuration }))
      }))} />}
      <section className="collection" aria-labelledby="featured-title">
        <header className="collection-heading">
          <h2 id="featured-title">Featured apartments</h2>
          {showCatalog && <Link className="text-link collection-link" href="/apartemen">Full catalog <span aria-hidden="true">↗</span></Link>}
        </header>
        <ApartmentList apartments={publishedApartments.slice(0, 3)} heading="h3" />
      </section>
      {publishedPosts.length > 0 && (
        <details className="article-index">
          <summary>{prototype ? 'Sample articles' : 'Articles'}</summary>
          <ul>{publishedPosts.map(post => <li key={post.slug}><Link className="text-link" href={post.permalink} prefetch={false}>{post.title}</Link></li>)}</ul>
        </details>
      )}
    </>
  )
}
