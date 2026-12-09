'use client'

import { sumBy } from 'lodash'

import LoadingSpinner from '../LoadingSpinner'
import { DatasetKey } from '../../helpers/datasets'
import type { DatasetStatus } from '../../hooks/useDataset'
import { dollarValueFormatter } from '../../helpers/value-formatters'
import { defaultProseClasses } from '../../helpers/prose-classes'

const recruitingStatusCode = '2'

interface Props {
    grants: any[]
    trials: any[]
    statuses: Record<DatasetKey, DatasetStatus>
}

/** Both of an outbreak page's datasets side by side, ahead of the switch that picks one. */
export default function OutbreakDatasetsOverview({ grants, trials, statuses }: Props) {
    // Both sides fill in together, once neither is still loading.
    const loading = Object.values(statuses).includes('loading')

    const stats: {
        dataset: DatasetKey
        heading: string
        facts: { label: string; value: string }[]
    }[] = [
        {
            dataset: 'grants',
            heading: 'Funding awards',
            facts: [
                { label: 'Awards', value: grants.length.toLocaleString() },
                {
                    label: 'Known financial commitments',
                    value: dollarValueFormatter(sumBy(grants, grant => Number(grant.GrantAmountConverted) || 0)),
                },
            ],
        },
        {
            dataset: 'clinical-trials',
            heading: 'Clinical trials',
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
                {stats.map(({ dataset, heading, facts }) => (
                    <div key={dataset} className="bg-primary/40 p-4 rounded-2xl flex flex-col gap-4">
                        <h3 className="uppercase tracking-widest font-bold text-sm text-secondary">
                            {heading}
                        </h3>

                        <dl className="grow grid grid-cols-2 gap-4">
                            {facts.map(({ label, value }) => (
                                <div
                                    key={label}
                                    className="flex flex-col justify-between bg-primary text-secondary rounded-xl p-4"
                                >
                                    <dt className="uppercase text-xs tracking-widest font-bold">{label}</dt>
                                    <dd className="text-lg md:text-3xl lg:text-4xl font-bold mt-2">
                                        {loading ? (
                                            <>
                                                <LoadingSpinner className="size-8 animate-spin text-secondary" aria-hidden="true" />
                                                <span className="sr-only">Loading</span>
                                            </>
                                        ) : statuses[dataset] === 'failed' ? (
                                            <>
                                                <span aria-hidden="true">–</span>
                                                <span className="sr-only">Unavailable</span>
                                            </>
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
        </section>
    )
}
