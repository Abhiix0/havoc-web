import { expect, test } from '@playwright/test'

test('homepage renders its major sections', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /your code works/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /passing tests/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /explore havoc/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /your agent writes/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /get havoc/i })).toBeVisible()
})

test('homepage does not overflow horizontally', async ({ page }) => {
  await page.goto('/')

  const widths = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
  }))

  expect(widths.document).toBeLessThanOrEqual(widths.viewport)
})

test('download state remains unavailable', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByText('Release unavailable')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Download HAVOC' })).toBeDisabled()
})
