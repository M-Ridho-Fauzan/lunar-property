import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'

const production = process.env.LUNAR_TEST_PRODUCTION === '1'
const listing = '/apartemen'
const demo = '/apartemen/sample-apartment'

test('apartment listing and direct routes use the same publication rules', async ({ request }) => {
  const list = await request.get(listing)
  const detail = await request.get(demo)

  if (production) {
    expect(list.status()).toBe(404)
    expect(detail.status()).toBe(404)
  } else {
    expect(list.status()).toBe(200)
    expect(detail.status()).toBe(200)
    expect(list.headers()['x-robots-tag']).toContain('noindex')
    expect(detail.headers()['x-robots-tag']).toContain('noindex')
    expect(await list.text()).toContain('href="/apartemen/sample-apartment"')
    const html = await detail.text()
    expect(html).toContain('Sample apartment')
    expect(html).toContain('Demo')
    expect(html).not.toMatch(/href="[^"]*(?:wa\.me|whatsapp)/i)
  }

  for (const slug of ['apartment-draft-proof', 'unknown-apartment']) {
    const response = await request.get(listing + '/' + slug)
    expect(response.status()).toBe(404)
    expect(await response.text()).not.toContain('Apartment draft proof')
  }
})

test('Velite excludes apartment drafts and their assets before export', () => {
  const output = readFileSync('.velite/apartments.json', 'utf8')
  expect(output).not.toContain('apartment-draft-proof')
  expect(readdirSync('public/static').filter(name => name.startsWith('apartment-draft-proof-'))).toEqual([])
  if (production) {
    expect(output).not.toContain('sample-apartment')
    expect(readdirSync('public/static').filter(name => name.startsWith('apartment-demo-proof-'))).toEqual([])
  } else {
    expect(output).toMatch(/"slug"\s*:\s*"sample-apartment"/)
    expect(readdirSync('public/static').some(name => name.startsWith('apartment-demo-proof-'))).toBeTruthy()
  }
})
