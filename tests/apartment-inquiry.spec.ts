import { expect, test } from '@playwright/test'

import { buildInquiry, getSiteDate, getWhatsAppLink } from '../lib/apartment-inquiry'
import { siteConfig } from '../lib/site-config'
import { getPublishedApartmentInquiryDestination, getSitePolicy } from '../lib/site-policy'

const options = [
  { id: 'night', label: 'Nightly', unit: 'night', minDuration: 1, maxDuration: 3, enabled: true },
  { id: 'month', label: 'Monthly', unit: 'month', minDuration: 2, maxDuration: 12, enabled: false }
] as const
const apartment = { title: 'Studio & Kota', slug: 'studio-kota', maxGuests: 2, options }
const input = { option: 'night', arrival: '2028-02-29', duration: '3', guests: '2', visitor: 'Réza', notes: 'Tarif & fasilitas?\nTerima kasih ☾' }

test('validates the selected option, civil date, duration and capacity', () => {
  const today = getSiteDate(new Date('2028-02-28T18:00:00Z'))
  expect(today).toBe('2028-02-29')
  expect(buildInquiry(apartment, input, today)).toHaveProperty('message')
  for (const changes of [
    { option: 'month' }, { option: 'unknown' }, { arrival: '2028-02-28' },
    { arrival: '2028-02-30' }, { duration: '4' }, { duration: '1.5' },
    { guests: '0' }, { guests: '3' }, { visitor: '  ' }, { notes: 'a'.repeat(301) }
  ]) {
    expect(buildInquiry(apartment, { ...input, ...changes }, today)).toHaveProperty('errors')
  }
})

test('WhatsApp requires approved production contact and serializes the local preview once', () => {
  const env = {
    SITE_MODE: 'production',
    SITE_ORIGIN: 'https://lunar.example',
    APARTMENT_WHATSAPP_RECIPIENT: '6280000000000',
    APARTMENT_WHATSAPP_VERIFIED: '1'
  }
  const policy = getSitePolicy(env)
  const record = { demo: false }
  expect(getPublishedApartmentInquiryDestination(record, getSitePolicy({}), env)).toBeNull()
  expect(getPublishedApartmentInquiryDestination({ demo: true }, policy, env)).toBeNull()
  expect(getPublishedApartmentInquiryDestination(record, policy, { ...env, APARTMENT_WHATSAPP_VERIFIED: '' })).toBeNull()
  expect(getPublishedApartmentInquiryDestination(record, policy, { ...env, APARTMENT_WHATSAPP_RECIPIENT: '+6280000000000' })).toBeNull()

  const destination = getPublishedApartmentInquiryDestination(record, policy, env)
  const result = buildInquiry(apartment, input, '2028-02-29')
  if (!('message' in result)) throw new Error('Expected a valid inquiry')
  expect(getWhatsAppLink(destination, 'https://preview.vercel.app', result.message)).toBeNull()
  expect(getWhatsAppLink(null, env.SITE_ORIGIN, result.message)).toBeNull()
  const url = new URL(getWhatsAppLink(destination, env.SITE_ORIGIN, result.message)!)
  expect(url.origin + url.pathname).toBe('https://wa.me/6280000000000')
  expect(url.search).toContain('Studio%20%26%20Kota')
  expect([...url.searchParams]).toEqual([['text', result.message]])
  expect(result.message).toContain('Studio & Kota (studio-kota)')
  expect(result.message).toContain(`Hello ${siteConfig.name}`)
  expect(result.message).toContain(`Arrival: ${input.arrival} (${siteConfig.timeZone.label})`)
  expect(result.message).toContain('Tarif & fasilitas?\nTerima kasih ☾')
})
