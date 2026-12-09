import type { Metadata } from "next";
import Link from "next/link";

import { ApartmentList } from "@/components/apartment-list";
import { HeroArt } from "@/components/hero-art";
import { StaySearch } from "@/components/stay-search";
import { publishedApartments, publishedPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { getSitePolicy } from "@/lib/site-policy";

import { heroAssets, heroSizes, preloadHero } from "./hero-assets";

export const metadata: Metadata = {
  ...pageMetadata({
    path: siteConfig.routes.home,
    title: `${siteConfig.name} | Apartment stays`,
    description: siteConfig.description,
  }),
  ...(siteConfig.author && {
    authors: [
      {
        name: siteConfig.author,
        url: siteConfig.links.personalSite || undefined,
      },
    ],
  }),
};

export default function Home() {
  const prototype = getSitePolicy().mode === "prototype";
  const showCatalog = prototype || publishedApartments.length > 0;

  return (
    <>
      <section className="landing-hero" aria-labelledby="landing-title">
        <script dangerouslySetInnerHTML={{ __html: preloadHero }} />
        <HeroArt images={heroAssets} sizes={heroSizes} />
        <div className="hero-copy">
          <h1 id="landing-title">
            A place to
            <br />
            <em>come home to.</em>
          </h1>
          <p>
            Explore the {siteConfig.name} collection by location, room size and
            length of stay. Find the details you need before you inquire.
          </p>
          {showCatalog && (
            <Link
              className="button button--primary"
              href={siteConfig.routes.apartments}
            >
              Explore apartments <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <span className="hero-caption">Architectural illustration</span>
      </section>
      {showCatalog && (
        <StaySearch
          apartments={publishedApartments.map(
            ({ title, permalink, demo, maxGuests, rentalOptions }) => ({
              title,
              permalink,
              demo,
              maxGuests,
              nightlyOptions: rentalOptions
                .filter(({ unit, enabled }) => unit === "night" && enabled)
                .map(({ minDuration, maxDuration }) => ({
                  minDuration,
                  maxDuration,
                })),
            }),
          )}
        />
      )}
      <section className="collection" aria-labelledby="featured-title">
        <header className="collection-heading">
          <h2 id="featured-title">Featured apartments</h2>
          {showCatalog && (
            <Link
              className="text-link collection-link"
              href={siteConfig.routes.apartments}
            >
              Full catalog <span aria-hidden="true">↗</span>
            </Link>
          )}
        </header>
        <ApartmentList
          apartments={publishedApartments.slice(
            0,
            siteConfig.homepage.featuredApartmentLimit,
          )}
          heading="h3"
        />
      </section>
      {publishedPosts.length > 0 && (
        <details className="article-index">
          <summary>{prototype ? "Sample articles" : "Articles"}</summary>
          <ul>
            {publishedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  className="text-link"
                  href={post.permalink}
                  prefetch={false}
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}
