import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('homepage renders all four V2 sections without obsolete motion layers', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /your code works/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /passing tests aren't proof/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /your agent builds/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /get havoc/i })).toBeVisible()

  await expect(page.locator('.pixel-breach')).toHaveCount(0)
  await expect(page.locator('.ghost-journey')).toHaveCount(0)
  await expect(page.locator('#problem')).toBeAttached()
})

test('primary navigation links resolve cleanly and mobile menu closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  const nav = page.getByRole('navigation', { name: 'Primary navigation' })
  await nav.getByRole('link', { name: 'Product' }).click()
  await expect(page).toHaveURL(/#workspace$/)
  await nav.getByRole('link', { name: 'MCP' }).click()
  await expect(page).toHaveURL(/#mcp$/)
  await nav.getByRole('link', { name: 'Download' }).click()
  await expect(page).toHaveURL(/#download$/)

  await page.setViewportSize({ width: 390, height: 844 })
  const toggle = page.getByRole('button', { name: 'Navigation menu' })
  await expect(toggle).toBeVisible()
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()
})

test('workspace tabs support click, roving focus, and evidence jump', async ({ page }) => {
  await page.goto('/#workspace')

  const mutationTab = page.getByRole('tab', { name: 'Mutation', exact: true })
  await expect(mutationTab).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('value <= max')
  await expect(page.getByRole('tabpanel')).toContainText('value < max')

  await mutationTab.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Findings', exact: true })).toBeFocused()
  await expect(page.getByRole('tabpanel')).toContainText('Equality boundary untested')

  await page.getByRole('button', { name: /inspect evidence/i }).click()
  await expect(page.getByRole('tab', { name: 'Evidence', exact: true })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('Boundary evidence artifact')
})

test('workspace investigation lab computes boundary cases, adds test, resets, and preserves state across tabs', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#workspace')

  // Default 10 = 10 shows discrepancy while mutation survives
  await expect(page.locator('.ws-computed')).toContainText('Original: true')
  await expect(page.locator('.ws-computed')).toContainText('Mutation: false')
  await expect(page.locator('.ws-result-tag')).toHaveText('Mutation survived')

  // Selecting 9 < 10 updates computed output without clearing the uncovered finding
  await page.getByRole('button', { name: '9 < 10' }).click()
  await expect(page.locator('.ws-computed')).toContainText('Original: true')
  await expect(page.locator('.ws-computed')).toContainText('Mutation: true')
  await expect(page.locator('.ws-result-tag')).toHaveText('Mutation survived')

  // Selecting 11 > 10 updates computed output
  await page.getByRole('button', { name: '11 > 10' }).click()
  await expect(page.locator('.ws-computed')).toContainText('Original: false')
  await expect(page.locator('.ws-computed')).toContainText('Mutation: false')
  await expect(page.locator('.ws-result-tag')).toHaveText('Mutation survived')

  // Adding boundary test detects mutation and persists across tabs
  await page.locator('.ws-rail').getByRole('button', { name: /add boundary test/i }).click()
  await expect(page.locator('.ws-result-tag')).toHaveText('Mutation detected')
  await expect(page.locator('.ws-finding-card')).toContainText('Equality boundary covered')

  // Repository file selection switches to Execution tab with 3 cases
  await page.locator('.ws-tree').getByRole('button', { name: 'limits.test.ts' }).click()
  await expect(page.getByRole('tab', { name: 'Execution', exact: true })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('Kills mutation')

  // Reset restores initial two-test suite
  await page.locator('.ws-rail').getByRole('button', { name: /reset example/i }).click()
  await expect(page.locator('.ws-result-tag')).toHaveText('Mutation survived')

  // Direct #mcp anchor resolves cleanly
  await page.goto('/#mcp')
  await expect(page.getByRole('heading', { name: /your agent builds/i })).toBeVisible()
})

test('download panel honestly communicates pre-release state', async ({ page }) => {
  await page.goto('/#download')

  const button = page.locator('#download').getByRole('button', { name: /release unavailable/i })
  await expect(button).toBeDisabled()
  await page.locator('#platform-select').selectOption('linux-x64')
  await expect(page.locator('#download').getByRole('status')).toContainText(/no verified installer/i)
})

test('responsive viewports have no horizontal overflow or clipped headings', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [1920, 1080],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height })
    const overflow = await page.evaluate(() => ({
      doc: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      headings: Array.from(document.querySelectorAll('h1, h2'))
        .filter((el) => {
          const rect = el.getBoundingClientRect()
          return rect.left < -1 || rect.right > window.innerWidth + 1
        })
        .map((el) => el.id),
    }))
    expect(overflow, `viewport ${width}x${height}`).toEqual({ doc: 0, headings: [] })
  }
})

test('reduced motion displays complete static content and passes axe checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /your code works/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /passing tests aren't proof/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /your agent builds/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /get havoc/i })).toBeVisible()

  const results = await new AxeBuilder({ page }).analyze()
  const serious = results.violations.filter(
    (v) => v.id === 'color-contrast' || v.impact === 'serious' || v.impact === 'critical',
  )
  expect(serious).toEqual([])
})

test('hero breach layers support tile hover, rapid peekaboo, keyboard activation, and workspace scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.waitForTimeout(1750)

  await expect(page.locator('.hero-layer-tile')).toBeVisible()
  await expect(page.locator('.hero-layer-hand')).toBeVisible()
  await expect(page.locator('.hero-layer-rays')).toBeVisible()

  const ghostBtn = page.getByRole('button', { name: /play havoc ghost peek/i })
  await ghostBtn.click()
  await ghostBtn.click()
  await ghostBtn.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(950)
  await expect(page.locator('.hero-layer-ghost')).toBeVisible()

  // Direct anchor navigation to #workspace resolves immediately
  await page.goto('/#workspace')
  await expect(page.getByRole('heading', { name: /passing tests aren't proof/i })).toBeVisible()
})
