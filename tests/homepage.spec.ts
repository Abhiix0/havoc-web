import { expect, test } from '@playwright/test'

test('the environment follows anchor jumps in both directions', async ({ page }) => {
  await page.goto('/')
  const world = page.locator('[data-phantom-world]')
  await expect(world).toHaveAttribute('data-scene', 'top')

  await page.locator('#mcp').evaluate((section) => section.scrollIntoView({ behavior: 'instant' }))
  await expect(world).toHaveAttribute('data-scene', 'mcp')

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(world).toHaveAttribute('data-scene', 'top')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(world).not.toHaveAttribute('data-scene', /.+/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'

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
  test.setTimeout(60_000)
  await page.addInitScript(() => {
    const observer = new MutationObserver((records) => {
      if (!records.some((record) => (record.target as Element).matches('canvas.pixel-breach__canvas'))) return
      document.documentElement.dataset.sawBreach = ''
      observer.disconnect()
    })
    observer.observe(document, { subtree: true, attributes: true, attributeFilter: ['data-fragmenting'] })
  })
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('data-saw-breach', '')
  await expect(page.locator('.pixel-breach')).toBeHidden({ timeout: 3000 })

  await page.reload()
  await expect(page.locator('.ghost-journey[data-active]')).toBeAttached()
  await expect(page.locator('.pixel-breach')).toHaveCount(0)
  await expect(page.locator('html')).not.toHaveAttribute('data-saw-breach', '')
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
  await page.evaluate(() => document.fonts.ready)
  const panelHeight = await page.locator('.workspace__frame').evaluate((frame) => frame.getBoundingClientRect().height)
  await view('Mutation').click()
  await expect(page.getByRole('tabpanel')).toContainText('Inclusive comparison')
  await view('Mutation').press('ArrowRight')
  await expect(view('Findings')).toBeFocused()
  await expect(page.getByRole('tabpanel')).toContainText('Boundary condition untested')
  await view('Findings').press('End')
  await expect(view('Evidence')).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('Mutated outcome')
  await expect(page.getByRole('tabpanel')).toHaveCount(1)
  expect(await page.locator('.workspace__frame').evaluate((frame) => frame.getBoundingClientRect().height)).toBe(panelHeight)
  await view('Evidence').press('Home')
  await expect(view('Analysis')).toBeFocused()
})

test('production assets load under the configured Cloudflare headers', async ({ page }) => {
  const headers = Object.fromEntries(
    readFileSync('public/_headers', 'utf8').split(/\r?\n/).flatMap((line) => {
      const separator = line.indexOf(':')
      return separator < 0 ? [] : [[line.slice(0, separator).trim(), line.slice(separator + 1).trim()]]
    }),
  )
  await page.route((url) => url.pathname === '/', async (route) => {
    const response = await route.fetch()
    await route.fulfill({ response, headers: { ...response.headers(), ...headers } })
  })

  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })
  await page.goto('/')
  await page.evaluate(async () => {
    await document.fonts.ready
    await document.fonts.load('italic 900 24px Fraunces')
    await document.fonts.load('400 24px "JetBrains Mono"')
  })
  await expect(page.getByRole('main')).toBeVisible()
  await expect(page.locator('.pixel-breach')).toBeHidden()
  expect(errors).toEqual([])
})

test('review viewports keep headline glyphs and essential controls within the viewport', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  for (const [width, height] of [[320,568],[360,800],[390,844],[430,932],[768,1024],[769,1024],
    [820,1180],[1024,768],[1280,720],[1440,900],[1920,1080],[2560,1440],[844,390]]) {
    await page.setViewportSize({ width, height })
    const overflow = await page.evaluate(() => {
      const outside = (box: DOMRect) => box.width > 0 && (box.left < -1 || box.right > innerWidth + 1)
      const headings = Array.from(document.querySelectorAll('h1,h2')).filter((heading) => {
        const text = document.createRange()
        text.selectNodeContents(heading)
        return Array.from(text.getClientRects()).some(outside)
      }).map((heading) => heading.id)
      const controls = Array.from(document.querySelectorAll('nav a, nav button, [role="tab"]'))
        .filter((control) => outside(control.getBoundingClientRect())).map((control) => control.textContent)
      return { document: Math.max(0, document.documentElement.scrollWidth - innerWidth), headings, controls }
    })
    expect(overflow, `geometry at ${width} × ${height}`).toEqual({ document: 0, headings: [], controls: [] })
  }
})

test('Ghost journey survives instant jumps, reversal, and the footer action', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.pixel-breach')).toBeHidden()
  const ghost = page.locator('.ghost-journey svg')
  await expect(ghost).toHaveAttribute('data-pose', 'curious')

  for (const pose of ['skeptical', 'detective', 'symbol', 'heroic', 'farewell', 'symbol', 'curious']) {
    await page.locator(`[data-ghost-pose="${pose}"]`).evaluate((anchor) => {
      const top = anchor.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.33
      window.scrollTo({ top: Math.max(0, top + 1), behavior: 'instant' })
    })
    await expect(ghost).toHaveAttribute('data-pose', pose)
    if (pose === 'symbol' || pose === 'farewell') {
      await expect.poll(() => ghost.evaluate((svg, name) => {
        const anchor = document.querySelector(`[data-ghost-pose="${name}"]`)
        return Math.abs(svg.getBoundingClientRect().width - (anchor?.getBoundingClientRect().width ?? 0))
      }, pose)).toBeLessThan(2)
    }
  }

  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await expect(ghost).toHaveAttribute('data-pose', 'farewell')
  const farewell = page.getByRole('button', { name: 'Play Ghost farewell' })
  await farewell.focus()
  await expect(farewell).toBeFocused()
  await farewell.press('Enter')
  await expect.poll(() => ghost.evaluate((item) => item.getAnimations().length)).toBeGreaterThan(0)
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page).toHaveURL(/#top$/)
  await expect(ghost).toHaveAttribute('data-pose', 'curious')
  await expect(page.locator('.pixel-breach')).toHaveCount(0)
})

test('reduced motion presents static poses and a working verification panel', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#workspace')
  await expect(page.locator('.ghost-journey')).toBeHidden()
  await expect(page.locator('[data-ghost-pose="detective"] svg')).toBeVisible()
  await expect(page.locator('.pixel-breach')).toHaveCount(0)
  await page.getByRole('tab', { name: 'Evidence' }).click()
  await expect(page.getByRole('tabpanel')).toContainText('Expected outcome')
})

test('Ghost channels are reversible within a transition and respond to live reduced motion', async ({ page }) => {
  await page.goto('/')
  const ghost = page.locator('.ghost-journey[data-active] svg')
  await expect(ghost).toBeVisible()
  const target = await page.locator('[data-ghost-pose="skeptical"]').evaluate(
    (anchor) => Math.round((anchor.getBoundingClientRect().top + scrollY - innerHeight * .33) * .56),
  )
  async function seek(top: number) {
    await page.evaluate(async (value) => {
      scrollTo({ top: value, behavior: 'instant' })
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    }, top)
    return ghost.evaluate((element) => Number((element as SVGElement).style.getPropertyValue('--ghost-doubt')))
  }
  const forward = await seek(target)
  expect(forward).toBeGreaterThan(0)
  expect(forward).toBeLessThan(1)
  await seek(target + 200)
  expect(await seek(target)).toBeCloseTo(forward, 5)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(ghost).toHaveCount(0)
  await expect(page.locator('.problem__ghost svg')).toBeVisible()
})

test('Breach falls back when Canvas 2D is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => null })
  })
  await page.goto('/')
  await expect(page.locator('.pixel-breach')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: /Your code works/ })).toBeVisible()
  await page.getByRole('link', { name: 'Get HAVOC' }).first().click()
  await expect(page).toHaveURL(/#download$/)
})

test('the Ghost aligns after landscape resize during travel', async ({ page }) => {
  await page.goto('/')
  const ghost = page.locator('.ghost-journey[data-active] svg')
  await expect(ghost).toBeVisible()
  await page.evaluate(() => window.scrollTo({ top: innerHeight * .55, behavior: 'instant' }))
  await page.setViewportSize({ width: 844, height: 390 })
  const anchor = page.locator('[data-ghost-pose="symbol"]')
  await anchor.evaluate((element) => window.scrollTo({
    top: element.getBoundingClientRect().top + scrollY - innerHeight * .33 + 2,
    behavior: 'instant',
  }))
  await expect(ghost).toHaveAttribute('data-pose', 'symbol')
  await expect.poll(async () => {
    const [live, target] = await Promise.all([ghost.boundingBox(), anchor.boundingBox()])
    return live && target ? Math.abs(live.width - target.width) : Infinity
  }).toBeLessThan(2)
})
