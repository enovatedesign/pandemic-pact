/**
 * The development-stage axis shared by the funding-tracking clinical research
 * chart and the 100 Days Mission clinical trials chart.
 *
 * Three wordings exist for the same five or six rows. Where trial-phase and
 * development-stage grants stack into one row — the collapsed funding-tracking
 * chart, both 100 Days Mission views — the row has to name both, so it uses
 * `clinicalTrialPhaseLabels`. Where a section is all one or the other, it uses
 * that section's own wording. Always reference these constants rather than
 * retyping the strings; a label that differs by so much as a space becomes a
 * phantom extra row.
 */
export const clinicalTrialPhaseLabels = {
    preClinical: 'Pre-clinical studies',
    phase1: 'Phase 1 / Early Stage',
    phase2: 'Phase 2 / Intermediate Phase',
    phase3: 'Phase 3 / Late Stage',
    phase4: 'Phase 4 / Post-Market',
    unspecified: 'Unspecified phase / Stage',
} as const

/** Expanded-view wording for the three sections placed by clinical trial phase. */
export const trialPhaseLabels = {
    preClinical: 'Pre-clinical studies',
    phase1: 'Phase 1',
    phase2: 'Phase 2',
    phase3: 'Phase 3',
    phase4: 'Phase 4',
    unspecified: 'Unspecified phase',
} as const

/** Expanded-view wording for the Diagnostics section, which has no pre-clinical row. */
export const diagnosticsStageLabels = {
    phase1: 'Early Stage',
    phase2: 'Intermediate Phase',
    phase3: 'Late Stage',
    phase4: 'Post-Market',
    unspecified: 'Unspecified Stage',
} as const

/** The five rows shared by both wordings; pre-clinical is trial-phase only. */
export type DevelopmentStageKey = keyof typeof diagnosticsStageLabels

/**
 * A rendered row label mapped back to its row on the shared axis.
 *
 * The collapsed chart is a pivot of the expanded rows and the phase colours are
 * keyed by axis label, so both need a way back from whichever wording rendered
 * the row. Labels from outside this axis pass through untouched.
 */
const sharedAxisLabelByRowLabel: Record<string, string> = {
    [trialPhaseLabels.preClinical]: clinicalTrialPhaseLabels.preClinical,
    [trialPhaseLabels.phase1]: clinicalTrialPhaseLabels.phase1,
    [trialPhaseLabels.phase2]: clinicalTrialPhaseLabels.phase2,
    [trialPhaseLabels.phase3]: clinicalTrialPhaseLabels.phase3,
    [trialPhaseLabels.phase4]: clinicalTrialPhaseLabels.phase4,
    [trialPhaseLabels.unspecified]: clinicalTrialPhaseLabels.unspecified,
    [diagnosticsStageLabels.phase1]: clinicalTrialPhaseLabels.phase1,
    [diagnosticsStageLabels.phase2]: clinicalTrialPhaseLabels.phase2,
    [diagnosticsStageLabels.phase3]: clinicalTrialPhaseLabels.phase3,
    [diagnosticsStageLabels.phase4]: clinicalTrialPhaseLabels.phase4,
    [diagnosticsStageLabels.unspecified]: clinicalTrialPhaseLabels.unspecified,
}

export const sharedAxisLabel = (rowLabel: string): string =>
    sharedAxisLabelByRowLabel[rowLabel] ?? rowLabel

/** Row order for a section with no pre-clinical stage — everything but Therapeutics/Vaccines. */
export const trialPhaseOrder: string[] = [
    trialPhaseLabels.phase1,
    trialPhaseLabels.phase2,
    trialPhaseLabels.phase3,
    trialPhaseLabels.phase4,
    trialPhaseLabels.unspecified,
]

/** Row order for the Diagnostics section. */
export const diagnosticsStageOrder: string[] = [
    diagnosticsStageLabels.phase1,
    diagnosticsStageLabels.phase2,
    diagnosticsStageLabels.phase3,
    diagnosticsStageLabels.phase4,
    diagnosticsStageLabels.unspecified,
]

/** The broad research category for diagnostics research. */
export const diagnosticsResearchCategory = '13'

/**
 * Diagnostics subcategories to their place on the axis above. 13f (manufacturing
 * and supply chain), 13g (infrastructure), 13y (N/A) and 13z (unspecified
 * subtype) are deliberately absent: they are diagnostics research with no
 * development stage, so they count towards diagnostics totals but have nowhere
 * to sit here.
 *
 * `categoryValue` reuses the equivalent ClinicalTrial codes so the 100 Days
 * Mission rows, which colour and sort on Category Value, need no special casing.
 */
export const diagnosticsStageBuckets: {
    key: DevelopmentStageKey
    label: string
    categoryValue: string
    codes: string[]
}[] = [
    { key: 'phase1', label: diagnosticsStageLabels.phase1, categoryValue: '2', codes: ['13a'] },
    { key: 'phase2', label: diagnosticsStageLabels.phase2, categoryValue: '3', codes: ['13b'] },
    { key: 'phase3', label: diagnosticsStageLabels.phase3, categoryValue: '4', codes: ['13c'] },
    { key: 'phase4', label: diagnosticsStageLabels.phase4, categoryValue: '5', codes: ['13d'] },
    { key: 'unspecified', label: diagnosticsStageLabels.unspecified, categoryValue: '-99', codes: ['13e'] },
]

/**
 * Diagnostics research is category 13 in either the main or the secondary slot.
 * A record with no 13 subcategory still qualifies. Works for awards and for
 * clinical trial registrations, which carry the same four fields.
 */
export const isDiagnosticsRecord = (record: any): boolean =>
    (record?.ResearchCat ?? []).includes(diagnosticsResearchCategory) ||
    (record?.SecondaryResearchCat ?? []).includes(diagnosticsResearchCategory)

/**
 * Whether a record belongs on a bucket's row. A record with several stages
 * appears on several rows, matching how a multi-phase award is already counted
 * against each of its phases.
 */
export const matchesDiagnosticsStage = (record: any, codes: string[]): boolean =>
    isDiagnosticsRecord(record) &&
    [...(record?.ResearchSubcat ?? []), ...(record?.SecondaryResearchSubcat ?? [])]
        .some((code: string) => codes.includes(code))

export type InterventionPathway = 'vaccines' | 'therapeutics' | 'diagnostics'

/** Clinical trials (ICTRP) `Interventions` codes for the three countermeasure pathways. */
export const pathwayInterventionCode: Record<InterventionPathway, string> = {
    vaccines: '1',
    therapeutics: '2',
    diagnostics: '4',
}

/**
 * Clinical trials (ICTRP) `Phase` codes for each row of the trial-phase axis.
 * Protocols ('1'), veterinary trials and "Not applicable" have no place on it.
 */
export const trialPhaseCodes: Record<Exclude<keyof typeof trialPhaseLabels, 'preClinical'>, string[]> = {
    phase1: ['2'],
    phase2: ['3'],
    phase3: ['4'],
    phase4: ['5'],
    unspecified: ['7', '8', '99'],
}
