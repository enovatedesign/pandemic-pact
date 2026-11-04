'use client'

import { useMemo } from 'react'
import { sumBy } from 'lodash'
import { BeakerIcon, ClipboardListIcon, EyeIcon, SearchIcon } from '@heroicons/react/solid'

import VisualisationCard from '../VisualisationCard'
import LoadingSpinner from '../LoadingSpinner'
import PipelineChart from './PipelineChart'
import { GlobalFilterContext } from '../../helpers/filters'
import { DatasetKey } from '../../helpers/datasets'
import { InterventionPathway } from '../../helpers/clinical-trial-phases'
import { buildPipelineRows } from '../../helpers/outbreak-pipeline'
import {
    prepareClinicalResearchSubCategoryData,
    therapeuticsResearchCategoryLabel,
    vaccinesResearchCategoryLabel,
} from '../../helpers/bar-list'
import { dollarValueFormatter } from '../../helpers/value-formatters'
import { defaultProseClasses } from '../../helpers/prose-classes'
import type { IconComponent } from '../../helpers/types'

const recruitingStatusCode = '2'

const pathways: {
    pathway: InterventionPathway
    icon: IconComponent
    label: string
    grantsSection: string
}[] = [
    { pathway: 'vaccines', icon: BeakerIcon, label: 'Vaccines', grantsSection: vaccinesResearchCategoryLabel },
    { pathway: 'therapeutics', icon: ClipboardListIcon, label: 'Therapeutics', grantsSection: therapeuticsResearchCategoryLabel },
    { pathway: 'diagnostics', icon: SearchIcon, label: 'Diagnostics', grantsSection: 'Diagnostics' },
]

// The overview ignores the sidebar, which only ever filters one dataset at a
// time; an empty filter set keeps the card's active-filter badge off.
const noFilters = {}

interface Props {
    grants: any[]
    trials: any[]
    loading: boolean
    onSelectDataset: (dataset: DatasetKey) => void
}

/** Both of an outbreak page's datasets side by side, ahead of the switch that picks one. */
export default function OutbreakDatasetsOverview({ grants, trials, loading, onSelectDataset }: Props) {
    const grantsSections = useMemo(() => prepareClinicalResearchSubCategoryData(grants), [grants])

    const tabs = useMemo(
        () =>
            pathways.map(({ pathway, icon, label, grantsSection }) => ({
                tab: { icon, label },
                content: (
                    <PipelineChart
                        rows={buildPipelineRows(
                            pathway,
                            grantsSections.find(section => section.label === grantsSection)?.data ?? [],
                            trials,
                        )}
                        xAxisLabel={pathway === 'diagnostics' ? 'Development Stage' : 'Clinical Trial Phase'}
                    />
                ),
            })),
        [grantsSections, trials],
    )

    const stats: {
        dataset: DatasetKey
        heading: string
        buttonLabel: string
        facts: { label: string; value: string }[]
    }[] = [
        {
            dataset: 'grants',
            heading: 'Grant funding',
            buttonLabel: 'View grant funding',
            facts: [
                { label: 'Grants', value: grants.length.toLocaleString() },
                {
                    label: 'Known financial commitments',
                    value: dollarValueFormatter(sumBy(grants, grant => Number(grant.GrantAmountConverted) || 0)),
                },
            ],
        },
        {
            dataset: 'clinical-trials',
            heading: 'Clinical trials',
            buttonLabel: 'View clinical trials',
            facts: [
                { label: 'Trial registrations', value: trials.length.toLocaleString() },
                {
                    label: 'Currently recruiting',
                    value: trials
                        .filter(trial => trial.RecruitmentStatus === recruitingStatusCode)
                        .length.toLocaleString(),
                },
            ],
        },
    ]

    return (
        <GlobalFilterContext.Provider value={{ filters: noFilters, grants, completeDataset: grants }}>
            <section
                id="datasets-overview"
                aria-labelledby="datasets-overview-heading"
                className="relative z-10 mx-auto my-6 lg:my-12 lg:container flex flex-col gap-6 lg:gap-12 scroll-mt-[50px]"
            >
                <div className={defaultProseClasses({ customClasses: 'text-center' })}>
                    <h2 id="datasets-overview-heading">
                        Pandemic PACT data for this outbreak
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
                    {stats.map(({ dataset, heading, buttonLabel, facts }) => (
                        <div key={dataset} className="bg-primary/40 p-4 rounded-2xl flex flex-col gap-4">
                            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                                <h3 className="uppercase tracking-widest font-bold text-sm text-secondary whitespace-nowrap">
                                    {heading}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => onSelectDataset(dataset)}
                                    className="flex justify-between items-center gap-2 rounded-full py-1 px-3 border-2 border-secondary bg-secondary text-white text-sm lg:text-base font-medium uppercase whitespace-nowrap hover:bg-secondary-darker hover:border-primary transition duration-300"
                                >
                                    {buttonLabel}
                                    <EyeIcon className="w-4 h-4 lg:w-6 lg:h-6" aria-hidden="true" />
                                </button>
                            </div>

                            <dl className="grow grid grid-cols-2 gap-4">
                                {facts.map(({ label, value }) => (
                                    <div
                                        key={label}
                                        className="flex flex-col justify-between bg-primary text-secondary rounded-xl p-4"
                                    >
                                        <dt className="uppercase text-xs tracking-widest font-bold">{label}</dt>
                                        <dd className="text-lg md:text-3xl lg:text-4xl font-bold mt-2">
                                            {loading ? (
                                                <LoadingSpinner className="size-8 animate-spin text-secondary" />
                                            ) : (
                                                value
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    ))}
                </div>

                <VisualisationCard
                    id="countermeasure-pipeline"
                    title="From funding to trials: the countermeasure pipeline"
                    subtitle="Grants next to clinical trial registrations, by clinical trial phase (development stage for diagnostics). Sidebar filters do not apply to this chart."
                    footnote="Grants and trials spanning more than one phase or stage are counted in each."
                    tabPrefixLabel="Countermeasure:"
                    tabs={tabs}
                    dataExport={false}
                />
            </section>
        </GlobalFilterContext.Provider>
    )
}
