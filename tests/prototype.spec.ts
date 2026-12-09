import { readFileSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, test } from '@playwright/test'
import type axe from 'axe-core'

declare global {
  interface Window {
    axe: typeof axe
  }
}

const require = createRequire(import.meta.url)
const production = process.env.LUNAR_TEST_PRODUCTION === '1'
const fixture = '/prototype/inquiry'

test('temporary and unrecognized hosts receive noindex on HTML and 404 responses', async ({ request }) => {
  for (const host of ['lunar-preview.vercel.app', 'lunarXexample', 'other.example']) {
    const response = await request.get('/', { headers: { host, 'x-forwarded-host': 'lunar.example' } })
    expect(response.ok()).toBeTruthy()
    expect(response.headers()['x-robots-tag']).toContain('noindex')

    const missing = await request.get('/posts/nonexistent-safety-check', { headers: { host } })
    expect(missing.status()).toBe(404)
    expect(missing.headers()['x-robots-tag']).toContain('noindex')
  }
})

test('only the configured production host is exempt from the host-level restriction', async ({ request }) => {
  const response = await request.get('/', { headers: { host: 'lunar.example' } })
  expect(response.ok()).toBeTruthy()
  if (production) {
    expect(response.headers()['x-robots-tag']).toBeUndefined()
  } else {
    expect(response.headers()['x-robots-tag']).toContain('noindex')
  }
  // The starter has no verified production content.
  expect(await response.text()).toMatch(/name="robots" content="[^"]*noindex/)

  const robots = await request.get('/robots.txt')
  expect(robots.ok()).toBeTruthy()
  const directives = await robots.text()
  expect(directives).toMatch(/Allow: \/\s/)
  expect(directives).not.toMatch(/Sitemap:/i)
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  expect(await sitemap.text()).toMatch(/<urlset\b[^>]*>\s*<\/urlset>/)
  expect(await response.text()).not.toMatch(/rel="canonical"|property="og:url"/)
})

test('publication excludes drafts and unknown slugs and keeps starter content in prototype', async ({ request }) => {
  const home = await request.get('/')
  const html = await home.text()
  expect(html).not.toContain('safety-draft-marker')
  expect(html).not.toContain('publication-safety-draft')
  const post = await request.get('/posts/hello-world')
  const about = await request.get('/about')
  if (production) {
    expect(html).not.toContain('/posts/hello-world')
    expect(post.status()).toBe(404)
    expect(about.status()).toBe(404)
  } else {
    expect(html).toContain('/posts/hello-world')
    expect(post.status()).toBe(200)
    expect(about.status()).toBe(200)
    for (const route of ['/about', '/contact', '/posts/hello-world', '/posts/style-guide', fixture]) {
      const html = await (await request.get(route)).text()
      expect(html.match(/<h1\b/g), route).toHaveLength(1)
      expect(html, route).toMatch(/name="description" content="[^"]+"/)
      expect(html, route).toMatch(/name="robots" content="[^"]*noindex/)
      expect(html, route).not.toMatch(/rel="canonical"|property="og:url"/)
    }
  }

  for (const path of ['/posts/publication-safety-draft', '/publication-safety-draft-page', '/posts/nonexistent-safety-check', '/nonexistent-safety-check']) {
    const response = await request.get(path)
    expect(response.status()).toBe(404)
    expect(await response.text()).toContain('Page not found')
    expect(await response.text()).not.toMatch(/safety-(?:mdx-)?draft-marker/)
  }
})

test('drafts leave no generated record, taxonomy or attachment', () => {
  for (const collection of ['posts', 'pages', 'tags']) {
    const json = readFileSync(`.velite/${collection}.json`, 'utf8')
    expect(json).not.toMatch(/publication-safety-draft|safety-(?:mdx-)?draft-marker/)
  }
  const assets = readdirSync('public/static')
  expect(assets.filter(file => file.startsWith('draft-only-proof-'))).toEqual([])
})

test('the synthetic inquiry stays in the browser', async ({ page }) => {
  test.skip(production, 'Prototype-only fixture')
  const unexpectedRequests: string[] = []
  const popups: string[] = []
  page.on('popup', popup => popups.push(popup.url()))
  await page.context().route('**/*', route => {
    const url = new URL(route.request().url())
    return url.hostname === '127.0.0.1' ? route.continue() : route.abort()
  })
  const response = await page.goto(fixture)
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { name: 'Prototype inquiry' })).toBeVisible()
  const origin = new URL(page.url()).origin
  page.on('request', request => {
    const url = new URL(request.url())
    const staticResource = url.pathname.startsWith('/_next/static/') || url.pathname === '/favicon.ico'
    const frameworkPrefetch = url.searchParams.has('_rsc') && url.searchParams.size === 1
    if (url.origin !== origin || request.method() !== 'GET' || request.isNavigationRequest()
      || (!staticResource && !frameworkPrefetch)
      || decodeURIComponent(url.href).includes('Local draft')) {
      unexpectedRequests.push(url.href)
    }
  })
  await page.getByLabel('Sample message').fill('Local draft & details')
  await page.getByRole('button', { name: 'Preview message' }).click()
  await expect(page.getByRole('status')).toContainText('Local draft & details')
  expect(popups).toEqual([])
  expect(await page.evaluate(() => [
    ...Object.values(localStorage),
    ...Object.values(sessionStorage)
  ].join(' '))).not.toContain('Local draft & details')
  expect(unexpectedRequests).toEqual([])
  expect(await page.locator('a[href*="wa.me"], a[href*="whatsapp"], form').count()).toBe(0)
  await expect(page).toHaveURL(new RegExp(fixture + '$'))
})

test('axe checks the prototype apartment, inquiry and editorial routes', async ({ page }) => {
  test.skip(production, 'Prototype-only fixtures')
  test.setTimeout(60_000)
  await page.setViewportSize({ width: 390, height: 844 })
  const routes = ['/', fixture, '/apartemen', '/apartemen/sample-apartment', '/about', '/contact', '/posts/hello-world', '/posts/style-guide', '/nonexistent-safety-check']
  for (const theme of ['dark', 'light']) {
    for (const route of routes) {
      await page.goto(route)
      const toggle = page.getByRole('button', { name: 'Light theme' })
      const currentLight = await page.locator('html').evaluate(root => root.classList.contains('light'))
      if (currentLight !== (theme === 'light')) await toggle.click()
      await expect(page.locator('html')).toHaveClass(new RegExp('(?:^| )' + theme + '(?: |$)'))
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
      if (route === '/apartemen/sample-apartment') {
        await page.getByRole('link', { name: 'Preview inquiry' }).click()
        await page.getByRole('button', { name: 'Preview message' }).click()
        await expect(page.getByLabel('Arrival date')).toHaveAttribute('aria-invalid', 'true')
        await expect(page.getByLabel('Arrival date')).toBeFocused()
        await expect.poll(() => page.getByLabel('Rental option').evaluate(control => {
          const { x, y, width, height } = control.getBoundingClientRect()
          return document.elementFromPoint(x + width / 2, y + height / 2) === control
        })).toBe(true)
      }
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } })
        return result.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(node => node.target) }))
      })
      expect(violations, `${route} (${theme})`).toEqual([])
    }
  }
})

test('production hides the synthetic inquiry', async ({ request }) => {
  test.skip(!production, 'Production artifact only')
  const response = await request.get(fixture, { headers: { host: 'lunar.example' } })
  expect(response.status()).toBe(404)
  expect(await response.text()).not.toContain('Sample message')
})
