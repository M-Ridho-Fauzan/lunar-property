import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import {
  publishedApartments,
  publishedPages,
  publishedPosts,
} from "@/lib/content";
import { getSitePolicy } from "@/lib/site-policy";

import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { SiteFooter } from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import { ThemeAppearance } from "@/components/theme-appearance";

const policy = getSitePolicy();
const noindex =
  policy.mode === "prototype" ||
  (!publishedPages.length &&
    !publishedPosts.length &&
    !publishedApartments.length);

export const metadata: Metadata = {
  title: siteConfig.name,
  ...(noindex && { robots: { index: false } }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={siteConfig.language} suppressHydrationWarning>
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
          attribute="data-theme"
          defaultTheme={siteConfig.defaultTheme}
          enableColorScheme={false}
        >
          <ThemeAppearance />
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
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
