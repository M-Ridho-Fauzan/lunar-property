import type { Metadata } from 'next'
import Link from 'next/link'
import { ThemeProvider } from 'next-themes'

import { ModeToggle } from '@/components/mode-toggle'
import { getPageBySlug, publishedApartments, publishedPages, publishedPosts } from '@/lib/content'
import { getSitePolicy } from '@/lib/site-policy'

import './globals.css'

const policy = getSitePolicy()
const noindex = policy.mode === 'prototype' || (!publishedPages.length && !publishedPosts.length && !publishedApartments.length)

export const metadata: Metadata = {
  title: 'Lunar Property',
  ...(noindex && { robots: { index: false } })
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a className="skip-link button" href="#main-content">Skip to content</a>
          <header className="site-header" id="top">
            <div className="masthead site-width">
              <div className="identity">
                <Link className="brand" href="/" prefetch={false}>
                  <span className="brand-name">Lunar</span>
                  <span className="brand-detail">Property</span>
                </Link>
                {policy.mode === 'prototype' && <span className="badge">Prototype</span>}
              </div>
              <ModeToggle />
              <nav className="site-nav" aria-label="Primary">
                <ul>
                  {(policy.mode === 'prototype' || publishedApartments.length > 0) && <li><Link href="/apartemen" prefetch={false}>Apartments</Link></li>}
                  {getPageBySlug('about') && <li><Link href="/about" prefetch={false}>About</Link></li>}
                  {getPageBySlug('contact') && <li><Link href="/contact" prefetch={false}>Contact</Link></li>}
                  {policy.mode === 'prototype' && <li><Link className="nav-inquiry" href="/prototype/inquiry">Inquiry demo</Link></li>}
                </ul>
              </nav>
            </div>
          </header>
          <main className="site-main site-width" id="main-content" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <div className="site-width footer-row">
              <span>Lunar Property</span>
              <a className="text-link" href="#top">Back to top</a>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
