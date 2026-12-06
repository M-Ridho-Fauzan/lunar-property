import { expect, test } from '@playwright/test'

import { getSitePolicy, isPublishable } from '../lib/site-policy'

const production = { SITE_MODE: 'production', SITE_ORIGIN: 'https://lunar.example' }

test('mode and origin fail closed', () => {
  for (const env of [
    {},
    { ...production, SITE_MODE: 'prod' },
    { SITE_MODE: 'production' },
    { ...production, SITE_ORIGIN: 'http://lunar.example' },
    { ...production, SITE_ORIGIN: 'https://lunar.example:8443' },
    { ...production, SITE_ORIGIN: 'https://lunar.example/path' },
    { ...production, SITE_ORIGIN: 'https://lunar.example?query=1' },
    { ...production, SITE_ORIGIN: 'https://user:password@lunar.example' },
    { ...production, SITE_ORIGIN: 'https://127.0.0.1' },
    { ...production, SITE_ORIGIN: 'https://stage.localhost' },
    { ...production, SITE_ORIGIN: 'https://staging.vercel.app' },
    { ...production, VERCEL: '1' },
    { ...production, VERCEL_ENV: 'preview' },
    { ...production, VERCEL_ENV: 'production', VERCEL_TARGET_ENV: 'staging' }
  ]) {
    expect(getSitePolicy(env)).toEqual({ mode: 'prototype' })
  }

  expect(getSitePolicy({ ...production, VERCEL: '1', VERCEL_ENV: 'production' })).toEqual({
    mode: 'production',
    origin: 'https://lunar.example',
    hostname: 'lunar.example'
  })
})

test('draft status takes precedence over mode and verification', () => {
  for (const mode of ['prototype', 'production'] as const) {
    expect(isPublishable({ draft: true, verified: true }, mode)).toBe(false)
    expect(isPublishable({ draft: false, verified: true }, mode)).toBe(true)
  }
  expect(isPublishable({ draft: false, verified: false }, 'prototype')).toBe(true)
  expect(isPublishable({ draft: false, verified: false }, 'production')).toBe(false)
})
