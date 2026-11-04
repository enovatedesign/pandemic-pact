import test from 'node:test'
import assert from 'node:assert/strict'
import { buildPipelineRows, countTrialsByStage, pipelineStageOrder } from '../../app/helpers/outbreak-pipeline'

const vaccine = (phases: string[]) => ({ Interventions: ['1'], Phase: phases })

test('counts a multi-phase trial once in each of its phases', () => {
    const counts = countTrialsByStage([vaccine(['3', '4']), vaccine(['3'])], 'vaccines')

    assert.equal(counts['Phase 2'], 2)
    assert.equal(counts['Phase 3'], 1)
    assert.equal(counts['Phase 1'], 0)
})

test('ignores trials outside the pathway and phases off the axis', () => {
    const therapeutic = { Interventions: ['2'], Phase: ['2'] }
    const notApplicable = vaccine(['9999'])
    const protocol = vaccine(['1'])

    const counts = countTrialsByStage([therapeutic, notApplicable, protocol], 'vaccines')

    assert.deepEqual(Object.values(counts), [0, 0, 0, 0, 0])
})

test('buckets controlled, randomised and unspecified trials as unspecified phase', () => {
    const counts = countTrialsByStage([vaccine(['7']), vaccine(['8']), vaccine(['99'])], 'vaccines')

    assert.equal(counts['Unspecified phase'], 3)
})

test('places diagnostics trials by D1 development stage, not phase', () => {
    const diagnostic = (subCodes: string[], theme = ['D1']) => ({
        Interventions: ['4'],
        Phase: ['3'],
        DiagnosticsCategorisation: '1',
        DiagnosticsThemeCategory: theme,
        DiagnosticsD1Sub: subCodes,
    })

    const counts = countTrialsByStage(
        [diagnostic(['a']), diagnostic(['e']), diagnostic(['-99']), diagnostic(['a'], ['D2'])],
        'diagnostics',
    )

    assert.equal(counts['Early Stage'], 1)
    assert.equal(counts['Unspecified Stage'], 2)
    assert.equal(counts['Intermediate Phase'], 0)
})

test('joins grant rows to trial counts on every stage of the axis', () => {
    const rows = buildPipelineRows(
        'vaccines',
        [
            { 'Category Label': 'Pre-clinical studies', 'Total Grants': 4, 'Known Financial Commitments (USD)': 1000 },
            { 'Category Label': 'Phase 2', 'Total Grants': 2, 'Known Financial Commitments (USD)': 0 },
        ],
        [vaccine(['3'])],
    )

    assert.deepEqual(rows.map(row => row.stage), pipelineStageOrder('vaccines'))
    assert.deepEqual(rows[0], { stage: 'Pre-clinical studies', grants: 4, grantsUsd: 1000, trials: 0 })
    assert.deepEqual(rows[2], { stage: 'Phase 2', grants: 2, grantsUsd: 0, trials: 1 })
    assert.deepEqual(rows[1], { stage: 'Phase 1', grants: 0, grantsUsd: 0, trials: 0 })
})
