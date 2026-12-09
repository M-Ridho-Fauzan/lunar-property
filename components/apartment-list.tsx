import type { Apartment } from '#velite'
import Link from 'next/link'

import { MediaFigure } from '@/components/media-figure'
import { RentalOptions } from '@/components/rental-options'

type Props = {
  apartments: NonNullable<Apartment>[]
  heading: 'h2' | 'h3'
  prioritizeFirstCover?: boolean
}

export function ApartmentList({ apartments, heading: Heading, prioritizeFirstCover }: Props) {
  if (!apartments.length) return <p className="collection-empty">There are no apartments to show yet.</p>

  return (
    <ul className="apartment-list">
      {apartments.map((apartment, index) => {
        const cover = apartment.images[0]
        return (
          <li key={apartment.slug}>
            <article className="offering">
              <MediaFigure
                image={cover.image}
                alt={cover.alt}
                caption={cover.credit}
                sizes="(min-width: 90rem) 42rem, (min-width: 48rem) 48vw, 100vw"
                aboveTheFold={prioritizeFirstCover && index === 0}
              />
              <div className="offering-copy">
                {apartment.demo && <span className="badge">Demo apartment</span>}
                <Heading>{apartment.title}</Heading>
                <p className="muted">{apartment.location.building}, {apartment.location.city}</p>
                <p className="offering-facts">{apartment.roomType} <span>·</span> {apartment.areaSqm} m² <span>·</span> Up to {apartment.maxGuests} {apartment.maxGuests === 1 ? 'guest' : 'guests'}</p>
                <RentalOptions options={apartment.rentalOptions} />
                <Link className="text-link collection-link" href={apartment.permalink}>
                  View apartment<span className="sr-only"> details for {apartment.title}</span> <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          </li>
        )
      })}
    </ul>
  )
}
