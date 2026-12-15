import test from 'node:test'
import assert from 'node:assert/strict'
import {
    applyEbolaPriorities,
    findMissingSourceColumns,
    keyMapping,
    splitCountryCodeCell,
    splitMultiValueCell,
    splitResearchSubCategoryCell,
} from '../helpers/key-mapping'
import { investigatorDisplayNames } from '../../app/helpers/investigators'
import { unlistedCountryLabel } from '../../app/helpers/sentinel-codes'
import {
    diagnosticsStageBuckets,
    isDiagnosticsRecord,
    matchesDiagnosticsStage,
} from '../../app/helpers/clinical-trial-phases'
import { unlistedResearchCategoryLabel } from '../../app/helpers/research-categories'

test('splits multi-value cells on commas, semicolons and pipes', () => {
    assert.deepEqual(splitMultiValueCell('1, 13;4 | 7'), ['1', '13', '4', '7'])
    assert.deepEqual(splitMultiValueCell(''), [])
    assert.deepEqual(splitMultiValueCell(undefined), [])
})

test('subcategory codes are lower-cased to match the lookup', () => {
    assert.deepEqual(splitResearchSubCategoryCell('4C, 13a'), ['4c', '13a'])
    assert.deepEqual(splitResearchSubCategoryCell('N/A'), ['N/A'])
})

test('zero-padded country codes lose their padding to match the dictionary', () => {
    assert.deepEqual(splitCountryCodeCell('050, 840'), ['50', '840'])
    assert.deepEqual(splitCountryCodeCell('-99'), ['-99'])
    assert.deepEqual(splitCountryCodeCell('N/A'), ['N/A'])
})

test('only numeric codes in country fields fall back to Unspecified', () => {
    assert.equal(unlistedCountryLabel('ResearchLocationCountry', '99'), 'Unspecified')
    assert.equal(unlistedCountryLabel('ResearchLocationCountry', 'N/A'), undefined)
    assert.equal(unlistedCountryLabel('FundingOrgName', '99'), undefined)
})

test('a renamed source column is reported as missing', () => {
    const headings = Object.keys(keyMapping).flatMap(key => [key, `${key}___1`])

    assert.deepEqual(findMissingSourceColumns(headings), [])

    assert.deepEqual(
        findMissingSourceColumns(headings.map(heading => heading.replace('award_title_eng', 'grant_title_eng'))),
        ['award_title_eng'],
    )
})

test('a checkbox field counts as present through its choice columns', () => {
    const headings = Object.keys(keyMapping)
        .filter(key => key !== 'funder_name')
        .concat('funder_name___416')

    assert.deepEqual(findMissingSourceColumns(headings), [])
})

test('investigators with no name parts are dropped', () => {
    assert.deepEqual(
        investigatorDisplayNames([
            { title: 'Dr. ', firstName: 'Shirley', lastName: 'Hill' },
            { title: '', firstName: '', lastName: '' },
        ]),
        ['Dr. Shirley Hill'],
    )
    assert.deepEqual(investigatorDisplayNames([{ title: '', firstName: '', lastName: '' }]), [])
})

test('diagnostics is category 13 in either slot', () => {
    assert.equal(isDiagnosticsRecord({ ResearchCat: ['13'] }), true)
    assert.equal(isDiagnosticsRecord({ ResearchCat: ['4'], SecondaryResearchCat: ['13'] }), true)
})

test('a diagnostics record with no subcategory still qualifies', () => {
    assert.equal(isDiagnosticsRecord({ ResearchCat: ['13'], ResearchSubcat: [] }), true)
})

test('category 113 and subcategory 1a are not diagnostics', () => {
    assert.equal(isDiagnosticsRecord({ ResearchCat: ['113'] }), false)
    assert.equal(isDiagnosticsRecord({ ResearchCat: ['1'], ResearchSubcat: ['1a'] }), false)
})

test('development stage comes from 13a-13e in either slot', () => {
    const stagesFor = (record: any) =>
        diagnosticsStageBuckets
            .filter(({ codes }) => matchesDiagnosticsStage(record, codes))
            .map(({ key }) => key)

    assert.deepEqual(stagesFor({ ResearchCat: ['13'], ResearchSubcat: ['13a'] }), ['phase1'])
    assert.deepEqual(
        stagesFor({ ResearchCat: ['4'], SecondaryResearchCat: ['13'], SecondaryResearchSubcat: ['13e'] }),
        ['unspecified'],
    )
})

test('13f, 13g, 13y and 13z are diagnostics with no development stage', () => {
    const record = { ResearchCat: ['13'], ResearchSubcat: ['13f', '13g', '13y', '13z'] }

    assert.equal(isDiagnosticsRecord(record), true)
    assert.equal(diagnosticsStageBuckets.some(({ codes }) => matchesDiagnosticsStage(record, codes)), false)
})

test('Ebola priorities are only read under roadmap 27', () => {
    const values: { [key: string]: string[] } = {
        research_and_policy_roadmaps: ['26'],
        ebola_priorities: ['6'],
        ebola_priority_6_simplified: ['2'],
    }

    applyEbolaPriorities(values)

    assert.deepEqual(values.ebola_priorities, [])
    assert.deepEqual(values.ebola_priority_simplified, [])
})

test('simplified Ebola priorities are read from their ticked parent only', () => {
    const values: { [key: string]: string[] } = {
        research_and_policy_roadmaps: ['27'],
        ebola_priorities: ['6'],
        ebola_priority_6_simplified: ['2', '4'],
        ebola_priority_8_simplified: ['1'],
    }

    applyEbolaPriorities(values)

    assert.deepEqual(values.ebola_priorities, ['6'])
    assert.deepEqual(values.ebola_priority_simplified, ['6.2', '6.4'])
})

test('labels the research category codes kept outside the lookup', () => {
    assert.equal(unlistedResearchCategoryLabel('ResearchCat', '14'), 'N/A')
    assert.equal(unlistedResearchCategoryLabel('SecondaryResearchCat', '15'), 'Unspecified')
    assert.equal(unlistedResearchCategoryLabel('ResearchSubcat', '4y'), 'N/A')
    assert.equal(unlistedResearchCategoryLabel('ResearchSubcat', '4z'), 'Unspecified')
    assert.equal(unlistedResearchCategoryLabel('ResearchSubcat', '4a'), undefined)
    assert.equal(unlistedResearchCategoryLabel('AgeGroups', '14'), undefined)
})
