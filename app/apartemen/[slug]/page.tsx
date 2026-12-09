import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { IconCheck } from "@tabler/icons-react";

import { ApartmentInquiry } from "@/components/apartment-inquiry";
import FloatCtaWidget from "@/components/float-cta-widget";
import { GalleryImageDialog } from "@/components/gallery-image-dialog";
import { RentalOptions } from "@/components/rental-options";
import { MDXContent } from "@/components/mdx-content";
import { MediaFigure } from "@/components/media-figure";
import { getApartmentBySlug, publishedApartments } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import {
  getPublishedApartmentInquiryDestination,
  getSitePolicy,
} from "@/lib/site-policy";

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedApartments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const apartment = getApartmentBySlug((await params).slug);
  if (!apartment) notFound();
  const [cover] = apartment.images;
  return pageMetadata({
    path: apartment.permalink,
    title: apartment.seo?.title ?? apartment.title,
    description: apartment.seo?.description ??
      `${apartment.roomType} in ${apartment.location.building}, ${apartment.location.city}, for up to ${apartment.maxGuests} guests.`,
    image: { ...cover.image, alt: cover.alt },
  });
}

export default async function ApartmentPage({ params }: Props) {
  const apartment = getApartmentBySlug((await params).slug);
  if (!apartment) notFound();
  const destination = getPublishedApartmentInquiryDestination(
    apartment,
    getSitePolicy(),
  );
  const [cover, ...galleryImages] = apartment.images;

  return (
    <article className="unit-detail">
      <header className="page-intro">
        <Link className="text-link collection-link" href={siteConfig.routes.apartments}>
          <span aria-hidden="true">←</span> Apartment catalog
        </Link>
        <h1 className="page-heading">{apartment.title}</h1>
        {apartment.demo && <span className="badge">Demo apartment</span>}
        <p>
          {apartment.location.building}, {apartment.location.city}
        </p>
        {apartment.location.address && (
          <p className="muted">{apartment.location.address}</p>
        )}
      </header>
      <section
        className="media-gallery unit-gallery"
        aria-label="Apartment photos"
      >
        <MediaFigure
          image={cover.image}
          alt={cover.alt}
          caption={cover.credit}
          aboveTheFold
          sizes="(min-width: 90rem) 34rem, (min-width: 56rem) 42vw, calc(100vw - 2.5rem)"
        />
        {galleryImages.length > 0 && (
          <GalleryImageDialog>
            {galleryImages.map(({ image, alt, credit }, index) => (
              <MediaFigure
                key={`${image.src}-${index}`}
                image={image}
                alt={alt}
                caption={credit}
                sizes="(min-width: 90rem) 17rem, (min-width: 56rem) 21vw, (min-width: 48rem) calc(50vw - 2.5rem), calc(50vw - 1.75rem)"
                linkToFullImage
              />
            ))}
          </GalleryImageDialog>
        )}
      </section>
      <div className="content-stack">
        <dl className="fact-list">
          <div>
            <dt>Room type</dt>
            <dd>{apartment.roomType}</dd>
          </div>
          <div>
            <dt>Floor area</dt>
            <dd>{apartment.areaSqm} m²</dd>
          </div>
          <div>
            <dt>Capacity</dt>
            <dd>Up to {apartment.maxGuests} guests</dd>
          </div>
        </dl>
        <div className="prose editorial-prose">
          <MDXContent code={apartment.body} />
        </div>
        {!!apartment.amenities.length && (
          <section className="unit-facilities">
            <h2>Facilities</h2>
            <ul role="list">
              {apartment.amenities.map((amenity, index) => (
                <li key={`${amenity}-${index}`}>
                  <IconCheck size={16} aria-hidden="true" />
                  {amenity}
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="rental-options">
          <h2>Rental options</h2>
          <RentalOptions options={apartment.rentalOptions} />
        </section>
        <details className="unit-inquiry">
          <summary>Inquire about {apartment.title}</summary>
          <p className="muted" id="inquiry" tabIndex={-1}>
            {destination
              ? "Review your inquiry before opening WhatsApp on the official site."
              : "Preview your inquiry on this device."}
          </p>
          <noscript>
            <p className="muted">Enable JavaScript to preview your inquiry.</p>
          </noscript>
          <ApartmentInquiry
            apartment={{
              title: apartment.title,
              slug: apartment.slug,
              maxGuests: apartment.maxGuests,
              options: apartment.rentalOptions.map(
                ({ id, label, unit, minDuration, maxDuration, enabled }) => ({
                  id,
                  label,
                  unit,
                  minDuration,
                  maxDuration,
                  enabled,
                }),
              ),
            }}
            destination={destination}
          />
        </details>
        <FloatCtaWidget
          label={
            destination ? "Inquire about this apartment" : "Preview inquiry"
          }
        />
      </div>
    </article>
  );
}
