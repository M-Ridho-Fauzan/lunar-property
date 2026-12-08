import { expect, test } from '@playwright/test'

test('the desktop dock stays at the bottom and opens its panel without scrolling the page', async ({ page }) => {
  test.skip(process.env.LUNAR_TEST_PRODUCTION === '1', 'The sample catalog is prototype-only.')
  await page.setViewportSize({ width: 1280, height: 500 })
  await page.goto('/')

  const search = page.getByRole('search', { name: 'Find an apartment' })
  await expect(search).toHaveCSS('position', 'fixed')
  const wide = await search.evaluate(el => el.getBoundingClientRect().width)
  await page.evaluate(() => window.scrollTo(0, 240))
  await expect.poll(() => search.evaluate(el => el.getBoundingClientRect().width)).toBeLessThan(wide)
  const scrollY = await page.evaluate(() => window.scrollY)

  await search.getByRole('button', { name: /^Check-in/ }).click()
  const preview = search.getByRole('group', { name: 'Choose check-in date' })
  await expect(preview).toBeVisible()
  await expect(preview).toHaveAttribute('data-side', 'above')
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY)
  expect(await preview.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(search).toHaveCSS('transition-duration', '0s')
  await page.keyboard.press('Escape')
  await expect(preview).toBeHidden()
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY)

  for (const width of [768, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await expect(search).toBeHidden()
  }
})

test('homepage stay search uses the date range and both guest counts', async ({ page }) => {
  test.skip(process.env.LUNAR_TEST_PRODUCTION === '1', 'The sample catalog is prototype-only.')
  await page.clock.setFixedTime(new Date('2026-12-08T03:00:00Z'))
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')

  const search = page.getByRole('search', { name: 'Find an apartment' })
  const checkIn = search.getByRole('button', { name: /^Check-in/ })
  const checkOut = search.getByRole('button', { name: /^Check-out/ })
  const submit = search.getByRole('button', { name: 'Check availability' })

  await submit.click()
  await expect(search.getByRole('alert')).toHaveText('Choose a check-in date.')
  await expect(search.getByRole('table', { name: 'December 2026' })).toBeVisible()
  await expect(search.getByRole('table', { name: 'January 2027' })).toBeVisible()
  await expect(search.getByText('Add check-in', { exact: true })).toHaveAttribute('aria-current', 'true')
  const first = search.getByRole('button', { name: 'Tue, 8 Dec 2026', exact: true })
  const next = search.getByRole('button', { name: 'Wed, 9 Dec 2026', exact: true })
  await first.press('ArrowRight')
  await expect(next).toBeFocused()
  await first.click()
  await expect(search.getByText('Add check-out', { exact: true })).toHaveAttribute('aria-current', 'true')
  await expect(first).toBeDisabled()
  await search.getByRole('button', { name: 'Thu, 10 Dec 2026', exact: true }).click()
  await expect(checkOut).toBeFocused()

  await submit.click()
  const results = page.getByRole('region', { name: 'Matching apartments' })
  await expect(results.getByRole('link', { name: 'Sample apartment' })).toHaveAttribute('href', '/apartemen/sample-apartment')
  await expect(results).toContainText('Confirm dates with the property')

  await search.getByRole('button', { name: /^Guests/ }).click()
  await search.getByRole('button', { name: 'Add child' }).click()
  await search.getByRole('button', { name: 'Done' }).click()
  await submit.click()
  await expect(results).toContainText('No apartments match')

  await checkIn.click()
  await search.getByRole('button', { name: 'Clear dates' }).click()
  await expect(checkIn).toContainText('Add date')
  await expect(checkOut).toContainText('Add date')
  await page.keyboard.press('Escape')
  await expect(checkIn).toBeFocused()
})
