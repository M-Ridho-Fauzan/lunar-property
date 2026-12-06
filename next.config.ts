import type { NextConfig } from 'next'
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants'

import { getSitePolicy } from './lib/site-policy'

export default async function configure(phase: string): Promise<NextConfig> {
  const watch = phase === PHASE_DEVELOPMENT_SERVER

  if ((watch || phase === PHASE_PRODUCTION_BUILD) && !process.env.VELITE_STARTED) {
    const { build } = await import('velite')
    await build({ watch, clean: true, strict: true })

    // Next's workers inherit the completed build and leave the watcher in the dev server.
    process.env.VELITE_STARTED = '1'
  }

  const policy = getSitePolicy()
  return {
    async headers() {
      return [{
        source: '/:path*',
        ...(policy.mode === 'production' && {
          missing: [{ type: 'host', value: policy.hostname.replaceAll('.', '\\.') }]
        }),
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }]
      }]
    }
  }
}
