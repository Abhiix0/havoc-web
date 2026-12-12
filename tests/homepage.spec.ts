import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('homepage renders its major sections', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /your code works/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /tests pass/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /investigate/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /your agent builds/i })).toBeVisible()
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
  await expect(page.getByRole('link', { name: 'Get HAVOC', exact: false }).last()).toHaveAttribute('href', '#download')
  await expect(page.locator('#download').getByRole('link', { name: /get havoc/i })).toHaveCount(0)
})

test('primary section links resolve to landmarks', async ({ page }) => {
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Menu' })
  for (const [name, id] of [
    ['Product', 'workspace'],
    ['MCP', 'mcp'],
  ]) {
    if (await menu.isVisible()) await menu.click()
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    await nav.getByRole('link', { name }).click()
    await expect(page.locator(`#${id}`)).toBeVisible()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    if (await menu.isVisible()) await expect(menu).toHaveAttribute('aria-expanded', 'false')
  }
})

test('mobile navigation expands accessibly', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const menu = page.getByRole('button', { name: 'Menu' })
  await expect(menu).toBeVisible()
  await menu.click()
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await expect(
    page.getByRole('navigation', { name: 'Primary navigation' })
      .getByRole('link', { name: 'Product' }),
  ).toBeVisible()
})

test('Pixel Breach completes and replay is session-gated', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => sessionStorage.clear())
  await page.reload()

  await expect(page.locator('.pixel-breach')).toBeAttached()
  await expect(page.locator('.pixel-breach')).toBeHidden({ timeout: 3000 })

  await page.reload()
  await expect(page.locator('.pixel-breach')).toHaveCount(0)
})

test('reduced motion bypasses the Pixel Breach', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => sessionStorage.clear())
  await page.goto('/')

  await expect(page.locator('.pixel-breach')).toHaveCount(0)
})

test('homepage has no serious or critical accessibility violations', async ({ page }) => {
  test.setTimeout(60_000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  const results = await new AxeBuilder({ page }).analyze()
  const violations = results.violations.filter(
    (violation) => violation.id === 'color-contrast'
      || violation.impact === 'serious'
      || violation.impact === 'critical',
  )

  expect(violations).toEqual([])
})



test('verification views support click and roving keyboard focus', async ({ page }) => {
  await page.goto('/#workspace')
  const view = (name: string) => page.getByRole('tab', { name, exact: true })
  await expect(view('Analysis')).toHaveAttribute('aria-selected', 'true')
  await view('Mutation').click()
  await expect(page.getByRole('tabpanel')).toContainText('Inclusive comparison')
  await view('Mutation').press('ArrowRight')
  await expect(view('Findings')).toBeFocused()
  await expect(page.getByRole('tabpanel')).toContainText('Boundary condition untested')
  await view('Findings').press('End')
  await expect(view('Evidence')).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('Mutated outcome')
  await view('Evidence').press('Home')
  await expect(view('Analysis')).toBeFocused()
})
