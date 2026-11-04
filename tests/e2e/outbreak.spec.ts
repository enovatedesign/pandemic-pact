import { test, expect } from '@playwright/test'
import { collectPageErrors, LOADING_DATASET_TEXT } from './helpers'

/**
 * The dataset switch only renders where an editor has turned on "Show clinical
 * trials" for the outbreak in Craft, so these checks skip — rather than fail —
 * on an outbreak where it is off.
 */
const outbreakPath = process.env.OUTBREAK_WITH_TRIALS_PATH ?? '/outbreaks/ebola-3'

test.describe('outbreak dataset switch', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(outbreakPath, { waitUntil: 'domcontentloaded' })

        await expect(page.getByText(LOADING_DATASET_TEXT)).toBeHidden({ timeout: 60_000 })

        test.skip(
            (await page.locator('#dataset-switch').count()) === 0,
            `clinical trials are not switched on for ${outbreakPath} in the CMS`,
        )
    })

    test('the overview shows both datasets', async ({ page }) => {
        const overview = page.locator('#datasets-overview')

        await expect(overview.getByText('Grant funding')).toBeVisible()
        await expect(overview.getByText('Clinical trials', { exact: true })).toBeVisible()
        await expect(page.locator('#countermeasure-pipeline .recharts-surface').first()).toBeVisible()
    })

    test('switching to clinical trials swaps the charts and keeps the choice in the URL', async ({ page }) => {
        const { pageErrors } = collectPageErrors(page)

        const datasetSwitch = page.locator('#dataset-switch')

        await datasetSwitch.getByRole('button', { name: /Clinical trials/ }).click()

        await expect(page).toHaveURL(/[?&]dataset=clinical-trials\b/)
        await expect(page.locator('#ct-phase-development-stage')).toBeAttached()
        await expect(page.locator('#research-categories')).toHaveCount(0)

        await page.reload({ waitUntil: 'domcontentloaded' })

        await expect(datasetSwitch.getByRole('button', { name: /Clinical trials/ })).toHaveAttribute('aria-pressed', 'true')
        await expect(page.locator('#ct-phase-development-stage')).toBeAttached()

        await datasetSwitch.getByRole('button', { name: /Grant funding/ }).click()

        await expect(page).not.toHaveURL(/dataset=/)
        await expect(page.locator('#research-categories')).toBeAttached()

        expect(pageErrors).toEqual([])
    })
})
