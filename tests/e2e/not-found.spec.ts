import { test, expect, Page } from '@playwright/test'
import { collectPageErrors, frameworkWarnings } from './helpers'

/**
 * The custom 404 (app/not-found.tsx and the award and clinical trial variants).
 *
 * The status code matters as much as the page: a not-found rendered inside a
 * streamed response goes out as a 200, which search engines index. Adding a root
 * loading.tsx would do that silently, so every case here checks the status.
 */

/**
 * The title as it stands once the page has hydrated. Metadata is streamed, so a
 * route whose generateMetadata returns a fallback instead of calling notFound()
 * serves the right <title> and then replaces it on load.
 */
async function expectTitleAfterLoad(page: Page, title: string) {
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveTitle(title)
}

test('an unmatched URL gets the custom 404 page', async ({ page }) => {
    const { pageErrors, consoleErrors } = collectPageErrors(page)
    const path = '/this-page-does-not-exist-288'

    const response = await page.goto(path, { waitUntil: 'domcontentloaded' })

    expect(response?.status()).toBe(404)
    await expectTitleAfterLoad(page, 'Page not found | Pandemic PACT Tracker')

    const heading = page.getByRole('heading', { level: 1 })
    await expect(heading).toHaveCount(1)
    await expect(heading).toHaveAccessibleName(/^404:\s*Page not found$/)

    const canvas = page.getByTestId('dot-matrix-404')
    await expect(canvas).toBeAttached()
    await expect(canvas).toHaveAttribute('aria-hidden', 'true')

    const box = await canvas.boundingBox()
    expect(box?.width ?? 0, 'the dot-matrix canvas has no width').toBeGreaterThan(0)
    expect(box?.height ?? 0, 'the dot-matrix canvas has no height').toBeGreaterThan(0)

    // Dots have actually been drawn, rather than the canvas mounting empty.
    await expect.poll(() => canvas.evaluate((element: HTMLCanvasElement) => {
        const ctx = element.getContext('2d')
        if (!ctx || element.width === 0) return 0
        const { data } = ctx.getImageData(0, 0, element.width, element.height)
        let painted = 0
        for (let i = 3; i < data.length; i += 4) if (data[i] > 0) painted++
        return painted
    })).toBeGreaterThan(0)

    expect(frameworkWarnings(consoleErrors), `framework warnings on ${path}`).toEqual([])
    expect(pageErrors, `uncaught exceptions on ${path}`).toEqual([])
})

test('the dot-matrix canvas does not cause sideways scrolling on a phone', async ({ page }) => {
    // The canvas bleeds past its box so scattered dots aren't cropped; it clamps
    // the sideways bleed to the viewport itself, which this guards.
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/this-page-does-not-exist-288', { waitUntil: 'networkidle' })

    const canvas = page.getByTestId('dot-matrix-404')
    await expect.poll(async () => (await canvas.boundingBox())?.height ?? 0).toBeGreaterThan(128)

    const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow, 'the 404 page scrolls sideways at 375px').toBe(0)

    const box = await canvas.boundingBox()
    expect(box?.x ?? -1, 'the canvas starts left of the viewport').toBeGreaterThanOrEqual(0)
    expect((box?.x ?? 0) + (box?.width ?? 0), 'the canvas ends right of the viewport').toBeLessThanOrEqual(375)
})

test('the 404 search box submits to awards explore', async ({ page }) => {
    await page.goto('/this-page-does-not-exist-288', { waitUntil: 'domcontentloaded' })

    await page.getByRole('searchbox', { name: 'Award search' }).fill('mpox')
    await page.getByRole('button', { name: 'Search' }).click()

    await expect(page).toHaveURL(/\/grants\/explore\?q=mpox$/)
})

test('the 404 search box will not submit only spaces', async ({ page }) => {
    await page.goto('/this-page-does-not-exist-288', { waitUntil: 'domcontentloaded' })

    const input = page.getByRole('searchbox', { name: 'Award search' })
    await input.fill('   ')
    await page.getByRole('button', { name: 'Search' }).click()

    await expect(page).toHaveURL(/\/this-page-does-not-exist-288$/)
    expect(await input.evaluate((element: HTMLInputElement) => element.validity.valid)).toBe(false)
})

test('a CMS path that does not exist gets the custom 404 page', async ({ page }) => {
    const response = await page.goto('/about/meet-the-teem-288', { waitUntil: 'domcontentloaded' })

    expect(response?.status()).toBe(404)
    await expectTitleAfterLoad(page, 'Page not found | Pandemic PACT Tracker')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Page not found/)
})

test('an unknown award ID gets the award variant', async ({ page }) => {
    const { pageErrors } = collectPageErrors(page)

    const response = await page.goto('/grants/does-not-exist-288', { waitUntil: 'domcontentloaded' })

    expect(response?.status()).toBe(404)
    await expectTitleAfterLoad(page, 'Award not found | Pandemic PACT Tracker')
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(/^404:\s*Award not found$/)
    await expect(page.getByRole('search')).toHaveAttribute('action', '/grants/explore')

    expect(pageErrors, 'uncaught exceptions on an unknown award').toEqual([])
})

test('an unknown clinical trial ID gets the clinical trial variant', async ({ page }) => {
    const response = await page.goto('/clinical-trials/does-not-exist-288', { waitUntil: 'domcontentloaded' })

    expect(response?.status()).toBe(404)
    await expectTitleAfterLoad(page, 'Clinical research registration not found | Pandemic PACT Tracker')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Clinical research registration not found/)
    await expect(page.getByRole('search')).toHaveAttribute('action', '/clinical-trials/explore')
})
