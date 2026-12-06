import { expect, test } from '@playwright/test'

import { apartmentFacts } from '../lib/apartment-schema'
import { isApartmentPublishable } from '../lib/site-policy'

const option = {
  id: 'short-stay',
  label: 'Sample option',
  unit: 'night',
  minDuration: 1,
  maxDuration: 7,
  enabled: true
}

const facts = {
  title: 'Sample apartment',
  location: { city: 'Sample city', building: 'Sample building' },
  roomType: 'Studio',
  areaSqm: 30,
  maxGuests: 2,
  rentalOptions: [option]
}

test('apartment facts validate rental bounds, options, prices and occupancy', () => {
  expect(apartmentFacts.parse(facts).rentalOptions[0].price).toBeUndefined()

  for (const invalid of [
    { areaSqm: 0 },
    { maxGuests: 1.5 },
    { location: { ...facts.location, city: ' ' } },
    { rentalOptions: [option, { ...option, label: 'Duplicate' }] },
    { rentalOptions: [{ ...option, minDuration: 8 }] },
    { rentalOptions: [{ ...option, enabled: false }] },
    { rentalOptions: [{ ...option, unit: 'unsupported' }] },
    { rentalOptions: [{ ...option, price: { amount: -1, currency: 'IDR' } }] },
    { rentalOptions: [{ ...option, price: { amount: 1, currency: 'idr' } }] }
  ]) {
    expect(apartmentFacts.safeParse({ ...facts, ...invalid }).success).toBe(false)
  }

  const priced = apartmentFacts.parse({
    ...facts,
    rentalOptions: [{ ...option, price: { amount: 100, currency: 'IDR' } }]
  })
  expect(priced.rentalOptions[0]).toMatchObject({ unit: 'night', price: { amount: 100, currency: 'IDR' } })
})

test('apartment production eligibility requires verified inventory and configured recipient', () => {
  const verified = { draft: false, verified: true }
  const syntheticRecipient = '12025550100'
  expect(isApartmentPublishable(verified, 'prototype', undefined)).toBe(true)
  expect(isApartmentPublishable(verified, 'production', undefined)).toBe(false)
  expect(isApartmentPublishable(verified, 'production', '+12025550100')).toBe(false)
  expect(isApartmentPublishable(verified, 'production', syntheticRecipient)).toBe(true)
  expect(isApartmentPublishable({ ...verified, draft: true }, 'prototype', syntheticRecipient)).toBe(false)
  expect(isApartmentPublishable({ ...verified, demo: true }, 'production', syntheticRecipient)).toBe(false)
  expect(isApartmentPublishable({ ...verified, verified: false }, 'production', syntheticRecipient)).toBe(false)
})
