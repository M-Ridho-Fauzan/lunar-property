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
    expect(readdirSync('public/static').filter(name => name.startsWith('studio-study-'))).toEqual([])
  } else {
    expect(output).toMatch(/"slug"\s*:\s*"sample-apartment"/)
    expect(readdirSync('public/static').some(name => name.startsWith('studio-study-'))).toBeTruthy()
  }
})

test('opens a supporting photo without leaving the apartment page', async ({ page }) => {
  test.skip(production, 'The sample apartment is available in prototype mode only.')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(demo)

  const gallery = page.getByRole('region', { name: 'Apartment photos', exact: true })
  const scrollArea = gallery.getByRole('region', { name: 'More apartment photos' })
  const supportingPhotos = scrollArea.getByRole('link', { name: /View full image/ })
  const scrollHint = gallery.getByRole('button', { name: 'Scroll to more apartment photos' })
  await expect(supportingPhotos).toHaveCount(6)
  expect(await scrollArea.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true)
  await expect(scrollHint).toBeVisible()
  await scrollHint.click()
  await expect.poll(() => scrollArea.evaluate(el => el.scrollTop)).toBeGreaterThan(0)
  await scrollArea.press('End')
  await expect(scrollHint).toBeHidden()
  await scrollArea.press('Home')
  await expect(scrollHint).toBeVisible()

  const photo = gallery.getByRole('link', { name: /View full image:.*studio apartment layout/ })
  const original = await photo.getAttribute('href') ?? ''
  const dialog = page.getByRole('dialog', { name: 'Full-size apartment photo' })
  const close = dialog.getByRole('button', { name: 'Close' })

  await photo.press('Enter')
  await expect(page).toHaveURL(new RegExp(demo + '$'))
  await expect(dialog).toBeVisible()
  await expect(close).toBeFocused()
  await expect(dialog.getByRole('img')).toHaveAttribute('src', original)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(photo).toBeFocused()

  await photo.click()
  await close.click()
  await expect(dialog).toBeHidden()
  await expect(photo).toBeFocused()
  await expect(page).toHaveURL(new RegExp(demo + '$'))
})

test('landing and catalog lead to a unit-specific local inquiry', async ({ page }) => {
  await page.goto('/')
  const previewLink = page.getByRole('link', { name: 'Preview inquiry' })
  await expect(previewLink).toHaveCount(0)
  if (production) {
    await expect(page.getByText('There are no apartments to show yet.')).toBeVisible()
    await expect(page.locator('a[href^="/apartemen"]')).toHaveCount(0)
    return
  }

  await expect(page.getByRole('link', { name: 'View apartment details for Sample apartment' })).toHaveAttribute('href', demo)
  await page.getByRole('link', { name: 'Explore apartments' }).click()
  const offering = page.getByRole('article')
  await expect(offering).toContainText('Sample building, Sample city')
  await expect(offering).toContainText('Nightly stay · 1–3 nights')
  await offering.getByRole('link', { name: 'View apartment details for Sample apartment' }).press('Enter')
  await expect(page).toHaveURL(new RegExp(demo + '$'))
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await previewLink.press('Enter')
  await expect(page.locator('#inquiry')).toBeFocused()
  await expect(previewLink).toBeHidden()
  const preview = page.getByRole('button', { name: 'Preview message' })
  await preview.click()
  await expect(page.getByLabel('Arrival date')).toBeFocused()
  await page.getByLabel('Arrival date').fill('2000-02-29')
  await page.getByLabel('Duration').fill('4')
  await page.getByLabel('Guests').fill('3')
  await page.getByLabel('Your name').fill('Nadia & Réza')
  await preview.click()
  await expect(page.getByLabel('Arrival date')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByText('Enter a duration from 1 to 3 nights.')).toBeVisible()
  await expect(page.getByText('Enter a guest count from 1 to 2.')).toBeVisible()
  await page.getByLabel('Arrival date').fill('2099-02-28')
  await page.getByLabel('Duration').fill('2')
  await page.getByLabel('Guests').fill('2')
  await page.getByLabel('Notes (optional)').fill('Mohon info & tarif.\nTerima kasih!')
  await preview.click()
  const message = page.getByLabel('Message preview')
  await expect(message).toContainText('Sample apartment')
  await expect(message).toContainText('Nadia & Réza')
  await expect(message).toContainText('2099-02-28')
  await expect(message).toContainText('Duration: 2 nights')
  await expect(message).toContainText('Guests: 2')
  await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]')).toHaveCount(0)
  await page.getByLabel('Guests').fill('1')
  await expect(message).toHaveCount(0)
  expect(await page.evaluate(() => [
    ...Object.values(localStorage), ...Object.values(sessionStorage), location.search
  ].join(' '))).not.toContain('Nadia')
})
