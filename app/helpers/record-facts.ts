import type { Fact } from '@/app/components/KeyFacts'

const yesNoLabels: Record<string, string> = { '1': 'Yes', '0': 'No' }

const withFreeText = (labels: string[] = [], freeText?: string) =>
    freeText && freeText !== 'N/A' ? [...labels, `Other: ${freeText}`] : labels

/**
 * Key facts shared by the award and clinical trial pages: diagnostics detail,
 * Ebola priorities and BVD. Each group only appears when the record has it, so
 * records outside diagnostics and Ebola research gain no empty cells. REDCap's
 * branching already restricts each detail group to records whose parent choice
 * is selected, so a populated group is shown as delivered.
 */
export function diagnosticsAndEbolaFacts(record: any): Fact[] {
    const facts: Fact[] = []

    const add = (text: string, metric?: string | string[]) => {
        if (metric && metric.length > 0) {
            facts.push({ text, metric })
        }
    }

    add('Diagnostic Technology Class', withFreeText(record.DiagnosticsD1Sub, record.OtherDiagnosticsD1Sub))
    add('Diagnostics Use Setting', withFreeText(record.DiagnosticsD2Sub, record.OtherDiagnosticsD2Sub))
    add('Diagnostics Surveillance and Monitoring', withFreeText(record.DiagnosticsD3Sub, record.OtherDiagnosticsD3Sub))

    add('Ebola Research Priorities', record.EbolaResearchPriorities)
    add('Ebola Research Sub Priorities', record.EbolaResearchSubPriorities)

    // A blank BVD answer is "no recorded response", which is left off the page
    // rather than shown against every non-Ebola record; an explicit No is kept.
    add('BVD Research', yesNoLabels[record.BvdResearchAward])

    if (record.BvdResearchAward === '1') {
        add('Ebola BVD Priorities Unspecified', yesNoLabels[record.EbolaBvdPriorities])
    }

    return facts
}
