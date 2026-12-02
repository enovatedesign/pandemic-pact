import { test, expect, Page, Locator } from '@playwright/test'
import { LOADING_DATASET_TEXT } from './helpers'

/**
 * Hovering a bar must open its tooltip with figures in it, and nothing drawn around it.
 *
 * The bar lists open one shared react-tooltip from their charts' mouse handlers.
 * Recharts 3 stopped passing `activePayload` to those handlers, so every bar list
 * silently lost its tooltip with no error and nothing for `tsc` to catch (the
 * handler state is typed `any`). See `activePayloadFor` in app/helpers/tooltip.ts.
 */

const cases = [
    { name: 'grants research categories bar list', path: '/grants/visualise', card: '#grants-by-research-category' },
    {
        name: 'grants clinical trial phase categories',
        path: '/grants/visualise',
        card: '#distribution-of-clinical-research-grants-by-clinical-trial-phase',
    },
    {
        name: '100 Days Mission clinical trials stacked bars',
        path: '/grants/visualise/policy-roadmaps/100-days-mission',
        card: '#clinical-trials',
    },
    {
        name: '100 Days Mission study populations',
        path: '/grants/visualise/policy-roadmaps/100-days-mission',
        card: '#study-populations',
    },
    // Outbreak pages always show the active-filter badges, whose tooltips inject
    // react-tooltip's stylesheet — the case that gave the shared tooltip a white box.
    {
        name: 'outbreak research categories bar list',
        path: process.env.OUTBREAK_WITH_TRIALS_PATH ?? '/outbreaks/ebola-3',
        card: '#research-categories',
    },
]

/**
 * Hovers the card's first sizeable bar until `tooltip` shows figures. Retried as a
 * unit because cards above keep loading and shifting the layout, which moves the bar
 * out from under the pointer and closes a tooltip that had just opened.
 */
async function hoverUntilTooltip(
    page: Page,
    path: string,
    cardSelector: string,
    tooltip: (card: Locator) => Locator,
    check?: (tooltip: Locator) => Promise<void>,
) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    await expect(page.getByText(LOADING_DATASET_TEXT)).toBeHidden({ timeout: 60_000 })

    const card = page.locator(cardSelector)
    await expect(card).toBeVisible({ timeout: 45_000 })

    // A zero-width bar has nowhere to hover, so take the first one with some size.
    const bar = card.locator('.recharts-bar-rectangle path').filter({ visible: true }).first()
    await expect(bar, 'the chart rendered no bars').toBeVisible({ timeout: 45_000 })

    await expect(async () => {
        // Centre it: Playwright's own scrolling can leave the bar under the sticky jump bar.
        await bar.evaluate(element => element.scrollIntoView({ block: 'center' }))
        await bar.hover()
        await expect(tooltip(card), 'hovering a bar opened no tooltip').toBeVisible({ timeout: 2_000 })
        await expect(tooltip(card), 'the tooltip opened without any figures').toContainText(/\d/, { timeout: 2_000 })
        await check?.(tooltip(card))
    }).toPass({ timeout: 30_000 })
}

for (const { name, path, card } of cases) {
    test(`hovering a bar opens its tooltip: ${name}`, async ({ page }) => {
        await hoverUntilTooltip(
            page,
            path,
            card,
            () => page.locator('.react-tooltip__show'),
            // The content draws its own card; a painted wrapper shows as a box around it.
            tooltip => expect(tooltip, 'the tooltip wrapper has a background')
                .toHaveCSS('background-color', 'rgba(0, 0, 0, 0)', { timeout: 2_000 }),
        )
    })
}

test('hovering a bar opens its tooltip: clinical trials phase chart (Recharts tooltip)', async ({ page }) => {
    // The wrapper is always in the DOM; Recharts toggles its visibility.
    await hoverUntilTooltip(page, '/clinical-trials/visualise', '#ct-phase-development-stage', card =>
        card.locator('.recharts-tooltip-wrapper[style*="visibility: visible"]'),
    )
})
