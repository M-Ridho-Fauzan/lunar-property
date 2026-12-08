import Link from "next/link";
import { ModeToggle } from "../mode-toggle";
import { getPageBySlug } from "@/lib/content";

export default function SiteHeader({
  policy,
  publishedApart,
}: {
  policy: boolean;
  publishedApart: boolean;
}) {
  return (
    <header
      className="site-header w-full flex justify-center sticky top-0 z-10"
      id="top"
    >
      <div className="masthead site-width">
        <div className="identity">
          <Link className="brand" href="/" prefetch={false}>
            <span className="brand-name">Lunar</span>
            <span className="brand-detail">Property</span>
          </Link>
          {policy && <span className="badge">Prototype</span>}
        </div>
        <ModeToggle />
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {publishedApart && (
              <li>
                <Link href="/apartemen" prefetch={false}>
                  Apartments
                </Link>
              </li>
            )}
            {getPageBySlug("about") && (
              <li>
                <Link href="/about" prefetch={false}>
                  About
                </Link>
              </li>
            )}
            {getPageBySlug("contact") && (
              <li>
                <Link href="/contact" prefetch={false}>
                  Contact
                </Link>
              </li>
            )}
            {policy && (
              <li>
                <Link className="nav-inquiry" href="/prototype/inquiry">
                  Inquiry demo
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
