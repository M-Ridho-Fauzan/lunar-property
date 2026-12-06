import { expect, test } from '@playwright/test'

test('dark is the default and a keyboard-selected light theme persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  const root = page.locator('html')
  await expect(root).toHaveClass(/\bdark\b/)

  const skip = page.getByRole('link', { name: 'Skip to content' })
  await page.keyboard.press('Tab')
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()

  const theme = page.getByRole('button', { name: 'Light theme' })
  await expect(theme).toHaveAttribute('aria-pressed', 'false')
  await theme.focus()
  await page.keyboard.press('Space')
  await expect(root).toHaveClass(/\blight\b/)
  await expect(theme).toHaveAttribute('aria-pressed', 'true')

  await page.reload()
  await expect(root).toHaveClass(/\blight\b/)
  await expect(theme).toHaveAttribute('aria-pressed', 'true')
  await theme.press('Space')
  await expect(root).toHaveClass(/\bdark\b/)
})
