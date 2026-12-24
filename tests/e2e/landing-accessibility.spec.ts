import { expect, test } from '@playwright/test'

test('landing page content needs no hidden scrolling and keeps readable contrast', async ({ page }) => {
  await page.goto('/')

  const command = page.locator('.command code')
  expect(await command.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0)

  const contrast = await page.locator('.line .ln').last().evaluate((element) => {
    const luminance = (color: string) => {
      const [r, g, b] = color.match(/[\d.]+/g)!.slice(0, 3).map((part) => {
        const value = Number(part) / 255
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const text = luminance(getComputedStyle(element).color)
    const surface = luminance(getComputedStyle(element.closest('.trace')!).backgroundColor)
    return (Math.max(text, surface) + 0.05) / (Math.min(text, surface) + 0.05)
  })
  expect(contrast).toBeGreaterThanOrEqual(4.5)
})

test('every tab that names a panel points at one that exists', async ({ page }) => {
  await page.goto('/')

  for (const tab of await page.getByRole('tab').all()) {
    const panel = await tab.getAttribute('aria-controls')
    if (panel) await expect(page.locator(`#${panel}`)).toHaveCount(1)
  }
  await expect(page.getByRole('tab', { selected: true })).toHaveAttribute('aria-controls', /^panel-/)
})

test('missing page link is announced with its visible text', async ({ page }) => {
  await page.goto('/this-page-does-not-exist')
  await expect(page.getByRole('link', { name: 'Take me home' })).toBeVisible()
})
