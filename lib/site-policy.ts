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
    (mode === 'prototype' || isInternationalRecipient(recipient))
}

export type InquiryDestination = { origin: string; recipient: string }

function isInternationalRecipient(recipient: string | undefined): recipient is string {
  return typeof recipient === 'string' && /^[1-9]\d{6,14}$/.test(recipient)
}

// Published production records have already passed isApartmentPublishable in Velite.
export function getPublishedApartmentInquiryDestination(
  entry: Pick<PublicationFlags, 'demo'>,
  policy: SitePolicy,
  env: Readonly<Record<string, string | undefined>> = process.env
): InquiryDestination | null {
  const recipient = env.APARTMENT_WHATSAPP_RECIPIENT
  if (policy.mode !== 'production' || entry.demo || env.APARTMENT_WHATSAPP_VERIFIED !== '1' ||
      !isInternationalRecipient(recipient)) return null

  return { origin: policy.origin, recipient }
}
