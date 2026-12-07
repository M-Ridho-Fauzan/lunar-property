import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import {
  publishedApartments,
  publishedPages,
  publishedPosts,
} from "@/lib/content";
import { getSitePolicy } from "@/lib/site-policy";

import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";

const policy = getSitePolicy();
const noindex =
  policy.mode === "prototype" ||
  (!publishedPages.length &&
    !publishedPosts.length &&
    !publishedApartments.length);

export const metadata: Metadata = {
  title: "Lunar Property",
  ...(noindex && { robots: { index: false } }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/cormorant-garamond.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/dm-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <a className="skip-link button" href="#main-content">
            Skip to content
          </a>
          <SiteHeader
            policy={policy.mode === "prototype"}
            publishedApart={
              policy.mode === "prototype" || publishedApartments.length > 0
            }
          />
          <main
            className="site-main site-width"
            id="main-content"
            tabIndex={-1}
          >
            {children}
          </main>
          <footer className="site-footer">
            <div className="site-width footer-row">
              <span>Lunar Property</span>
              <a className="text-link" href="#top">
                Back to top
              </a>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
