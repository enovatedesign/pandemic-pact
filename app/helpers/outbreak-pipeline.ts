import {
    diagnosticsStageBuckets,
    diagnosticsStageOrder,
    InterventionPathway,
    isDiagnosticsD1Grant,
    matchesDiagnosticsStage,
    pathwayInterventionCode,
    trialPhaseCodes,
    trialPhaseLabels,
    trialPhaseOrder,
} from './clinical-trial-phases'

/** The grant-side fields the pipeline reads from a bar-list row. */
export interface GrantStageRow {
    'Category Label': string
    'Total Grants': number
    'Known Financial Commitments (USD)': number
}

export interface PipelineStageRow {
    stage: string
    grants: number
    grantsUsd: number
    trials: number
}

/** Vaccines and therapeutics run on the trial-phase axis, diagnostics on development stage. */
export const pipelineStageOrder = (pathway: InterventionPathway): string[] =>
    pathway === 'diagnostics'
        ? diagnosticsStageOrder
        : [trialPhaseLabels.preClinical, ...trialPhaseOrder]

const trialPhaseBuckets = (Object.keys(trialPhaseCodes) as (keyof typeof trialPhaseCodes)[]).map(
    key => ({ label: trialPhaseLabels[key], codes: trialPhaseCodes[key] }),
)

/**
 * Clinical trial registrations in a pathway, counted per stage. A trial spanning
 * several phases counts once in each, as multi-phase grants already do.
 */
export function countTrialsByStage(
    trials: any[],
    pathway: InterventionPathway,
): Record<string, number> {
    const inPathway = trials.filter(trial =>
        (trial.Interventions ?? []).includes(pathwayInterventionCode[pathway]),
    )

    if (pathway === 'diagnostics') {
        // The trials dataset codes diagnostics development stage with the same
        // D1 theme and sub-codes as grants, so the grants buckets apply as-is.
        const diagnosticsTrials = inPathway.filter(isDiagnosticsD1Grant)

        return Object.fromEntries(
            diagnosticsStageBuckets.map(({ label, codes }) => [
                label,
                diagnosticsTrials.filter(trial => matchesDiagnosticsStage(trial, codes)).length,
            ]),
        )
    }

    return Object.fromEntries(
        trialPhaseBuckets.map(({ label, codes }) => [
            label,
            inPathway.filter(trial =>
                (trial.Phase ?? []).some((phase: string) => codes.includes(phase)),
            ).length,
        ]),
    )
}

/** One row per stage on the pathway's axis, joining grant funding to trial registrations. */
export function buildPipelineRows(
    pathway: InterventionPathway,
    grantRows: GrantStageRow[],
    trials: any[],
): PipelineStageRow[] {
    const grantsByStage = new Map(grantRows.map(row => [row['Category Label'], row]))
    const trialsByStage = countTrialsByStage(trials, pathway)

    return pipelineStageOrder(pathway).map(stage => ({
        stage,
        grants: grantsByStage.get(stage)?.['Total Grants'] ?? 0,
        grantsUsd: grantsByStage.get(stage)?.['Known Financial Commitments (USD)'] ?? 0,
        trials: trialsByStage[stage] ?? 0,
    }))
}
