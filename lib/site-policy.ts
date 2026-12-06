type SitePolicy =
  | { mode: 'prototype' }
  | { mode: 'production'; origin: string; hostname: string }

export function getSitePolicy(env: Readonly<Record<string, string | undefined>> = process.env): SitePolicy {
  const prototype = { mode: 'prototype' } as const
  if (env.SITE_MODE !== 'production' || !env.SITE_ORIGIN) return prototype
  if (env.VERCEL && env.VERCEL_ENV !== 'production') return prototype
  if (env.VERCEL_ENV && env.VERCEL_ENV !== 'production') return prototype
  if (env.VERCEL_TARGET_ENV && env.VERCEL_TARGET_ENV !== 'production') return prototype

  const origin = URL.parse(env.SITE_ORIGIN)
  if (!origin || ![origin.origin, origin.origin + '/'].includes(env.SITE_ORIGIN)) return prototype

  const { hostname } = origin
  const domain = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*$/i
  const temporary = /(?:^|\.)(?:localhost|local|internal|vercel\.app|now\.sh)$/i
  if (origin.protocol !== 'https:' || origin.port || !domain.test(hostname) || temporary.test(hostname)) {
    return prototype
  }

  return { mode: 'production', origin: origin.origin, hostname }
}

type PublicationFlags = { draft: boolean; verified: boolean; demo?: boolean }

export function isPublishable(
  entry: PublicationFlags,
  mode: SitePolicy['mode']
) {
  return !entry.draft && (mode === 'prototype' || (entry.verified && entry.demo !== true))
}

export function isApartmentPublishable(
  entry: PublicationFlags,
  mode: SitePolicy['mode'],
  recipient: string | undefined
) {
  return isPublishable(entry, mode) &&
    (mode === 'prototype' || /^[1-9]\d{6,14}$/.test(recipient ?? ''))
}
