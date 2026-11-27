export const researchCategoryFields = [
    'ResearchCat',
    'ResearchSubcat',
    'SecondaryResearchCat',
    'SecondaryResearchSubcat',
]

/**
 * Research category codes that are deliberately absent from the research
 * category lookup, and so from the select options that drive the category
 * charts and filters: broad 14 (N/A) and 15 (Unspecified), the `y` / `z`
 * subcodes of each broad category, and the literal "N/A" of an empty slot.
 */
export function unlistedResearchCategoryLabel(field: string, code: string): string | undefined {
    if (!researchCategoryFields.includes(field)) {
        return undefined
    }

    const trimmed = String(code ?? '').trim()

    if (trimmed === '14' || trimmed === 'N/A' || /^\d+y$/.test(trimmed)) {
        return 'N/A'
    }

    if (trimmed === '15' || /^\d+z$/.test(trimmed)) {
        return 'Unspecified'
    }

    return undefined
}
