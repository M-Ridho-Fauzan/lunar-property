import Image from "next/image";
import Link from "next/link";
import wordmark from "@/app/lunar-property-wordmark.webp";
import { ModeToggle } from "../mode-toggle";
import { getPageBySlug } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export default function SiteHeader({
  policy,
  publishedApart,
}: {
  policy: boolean;
  publishedApart: boolean;
}) {
  const { name, navigation, routes } = siteConfig;
  const about = getPageBySlug(navigation.about.slug);
  const contact = getPageBySlug(navigation.contact.slug);

  return (
    <header
      className="site-header w-full flex justify-center sticky top-0 z-10"
      id="top"
    >
      <div className="masthead site-width">
        <div className="identity">
          <Link className="brand" href={routes.home} prefetch={false}>
            <Image className="brand-logo" src={wordmark} alt={name} loading="eager" unoptimized />
          </Link>
          {policy && <span className="badge">Prototype</span>}
        </div>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {publishedApart && (
              <li>
                <Link href={routes.apartments} prefetch={false}>
                  {navigation.apartments}
                </Link>
              </li>
            )}
            {about && (
              <li>
                <Link href={about.permalink} prefetch={false}>
                  {navigation.about.label}
                </Link>
              </li>
            )}
            {contact && (
              <li>
                <Link href={contact.permalink} prefetch={false}>
                  {navigation.contact.label}
                </Link>
              </li>
            )}
            {policy && (
              <li>
                <Link className="nav-inquiry" href={routes.inquiryDemo}>
                  {navigation.inquiryDemo}
                </Link>
              </li>
            )}
          </ul>
        </nav>
        <ModeToggle />
      </div>
    </header>
  );
}
