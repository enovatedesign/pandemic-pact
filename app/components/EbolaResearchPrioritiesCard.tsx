import { useEffect, useState } from 'react'
import VisualisationCard from './VisualisationCard'
import PrioritiesAccordion, { PriorityOption, SubPriorityOption } from './EbolaResearchPriorities/PrioritiesAccordion'
import selectOptions from '../../data/dist/select-options.json'
import { clinicalTrialsFullDataFilename, clinicalTrialsFilteredDataFilename } from '../helpers/export'
import { Scope, scopeLabels } from './EbolaResearchPriorities/ScopePill'
import { ebolaScopeColours } from '../helpers/colours'
import InfoModal from './InfoModal'
import LogoInverted from './LogoInverted'

const ScopeLegend = () => (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
        {(Object.keys(scopeLabels) as Scope[]).map(scope => (
            <li key={scope} className="flex items-center gap-x-2">
                <span className="size-3 rounded-sm" style={{ backgroundColor: ebolaScopeColours[scope] }} />
                {scopeLabels[scope]}
            </li>
        ))}
    </ul>
)

type EbolaPriorityOptions = { priorities: PriorityOption[], subPriorities: SubPriorityOption[] }

const grantsOptions: EbolaPriorityOptions = {
    priorities: selectOptions.EbolaResearchPriorities as PriorityOption[],
    subPriorities: selectOptions.EbolaResearchSubPriorities as SubPriorityOption[],
}

// Clinical trials resolve their labels from their own dictionary, whose select
// options are only published as runtime files.
const useClinicalTrialsOptions = (enabled: boolean): EbolaPriorityOptions => {
    const [options, setOptions] = useState<EbolaPriorityOptions>({ priorities: [], subPriorities: [] })

    useEffect(() => {
        if (!enabled) {
            return
        }

        const load = (field: string) =>
            fetch(`/data/clinical-trials/select-options/${field}.json`).then(response => (response.ok ? response.json() : []))

        Promise.all([load('EbolaResearchPriorities'), load('EbolaResearchSubPriorities')])
            .then(([priorities, subPriorities]) => setOptions({ priorities, subPriorities }))
            .catch(error => console.error(error))
    }, [enabled])

    return options
}

interface Props {
    dataset?: 'grants' | 'clinical-trials'
}

const EbolaResearchPrioritiesCard = ({ dataset = 'grants' }: Props) => {
    const isClinicalTrials = dataset === 'clinical-trials'
    const clinicalTrialsOptions = useClinicalTrialsOptions(isClinicalTrials)
    const { priorities, subPriorities } = isClinicalTrials ? clinicalTrialsOptions : grantsOptions

    // Wording differs only in what is being counted.
    const records = isClinicalTrials ? 'clinical research registrations' : 'awards'
    const recordsSubject = isClinicalTrials ? 'Clinical research registrations' : 'Research funding awards'
    const Records = isClinicalTrials ? 'Clinical research registrations' : 'Awards'

    // Wording supplied by the data owners for the clinical trials dataset.
    const clinicalTrialsScreening = 'Pandemic PACT receives weekly source files from the WHO International Clinical Trials Registry Platform (ICTRP). We screen the records for eligibility through our automated pipeline, followed by manual verification by the Pandemic PACT team.'

    const subTitle = (
        <>
            10 Research priorities for the ongoing BVD outbreak as outlined in <a
                href="https://iris.who.int/server/api/core/bitstreams/2ca5ef8f-d3cf-408b-8838-744dd6baeaf0/content"
                target="_blank"
                rel="noreferrer noopener"
            >
                Filovirus Collaborative Open Research Consortium research priorities for the ongoing Bundibugyo virus disease outbreak
            </a> report
        </>
    )

    const footnote = `We reviewed the 10 broad research priorities developed for the ongoing BVD outbreak by the Filovirus CORC and disaggregated each into simplified focus areas to facilitate mapping to research evidence. Mapping to some priority areas considered the full scope of Ebola research activities (where evidence from other ebolaviruses would be pertinent) whereas others focussed specifically on activities explicitly stating research involved BVD in alignment with the CORC’s framing for BVD research priorities. Priority areas are colour-coded by scope (BVD-specific research or all Ebola virus research). To view BVD ${records} mapped to the priorities, select Filter by BVD Research Only in the left panel. Note: Some ${records} may map to more than one priority area. Therefore, totals may exceed the actual counts.${isClinicalTrials ? ` ${clinicalTrialsScreening}` : ''}`

    const methodology = [
        `${recordsSubject} were mapped to the Ebola Bundibugyo virus disease (BVD) research priorities in collaboration with the Filoviridae Collaborative Open Research Consortium (CORC). Each priority area was reviewed and disaggregated into discrete sub-areas to ensure comprehensive coverage of its defined scope. Each sub-area was subsequently mapped to one or more corresponding Pandemic PACT research categories, resulting in a data extraction framework which was validated by the Filoviridae CORC.`,
        isClinicalTrials
            ? clinicalTrialsScreening
            : 'Eligible awards were identified through automated screening using Python-based methods, followed by manual verification to ensure accuracy of inclusion and classification.',
        `${Records} were first classified at the sub-area level and then aggregated to the corresponding main priority area. Because individual ${records} may be assigned to multiple sub-areas but are counted once within the main priority area, the sum of ${records} across sub-areas may exceed the main priority area total. Additionally, ${records} relevant to more than one main priority area are counted under each, so cumulative totals across priority areas may exceed the total number of unique ${records}.`,
    ]

    return (
        <VisualisationCard
            id={isClinicalTrials ? 'ct-ebola-research-priorities' : 'grants-by-ebola-research-priority'}
            {...(isClinicalTrials && {
                dataset: 'clinical-trials' as const,
                filenameToFetch: clinicalTrialsFullDataFilename,
                filteredFileName: clinicalTrialsFilteredDataFilename,
            })}
            title="Global Ebola Bundibugyo Research Priorities"
            subtitle={subTitle}
            logos={
                <>
                    <LogoInverted className="h-10 w-auto" aria-label="Pandemic PACT" role="img" />
                    <img src="/images/anrs-logo.png" alt="ANRS Emerging Infectious Diseases" className="h-10 w-auto" />
                </>
            }
            footnote={
                <>
                    {footnote}{' '}
                    <span className="ignore-in-image-export">
                        <InfoModal customButton={<span className="text-secondary underline">Read our full methodology</span>}>
                            <h3>Methodology</h3>

                            {methodology.map(paragraph => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </InfoModal>.
                    </span>
                </>
            }
        >
            <div className="w-full space-y-4">
                <ScopeLegend />

                <PrioritiesAccordion
                    priorityOptions={priorities}
                    subPriorityOptions={subPriorities}
                    countLabel={isClinicalTrials ? 'Number of Clinical Research Registrations' : undefined}
                />
            </div>
        </VisualisationCard>
    )
}

export default EbolaResearchPrioritiesCard
