'use client'

import { DatasetKey } from '../helpers/datasets'

interface Props {
    selected: DatasetKey
    onChange: (dataset: DatasetKey) => void
    counts: Record<DatasetKey, number | null>
}

const options: { dataset: DatasetKey; label: string }[] = [
    { dataset: 'grants', label: 'Funding awards' },
    { dataset: 'clinical-trials', label: 'Clinical trials' },
]

/**
 * Picks which dataset drives the sidebar and visualisations below it. Toggle
 * buttons rather than tabs: it swaps content elsewhere on the page, not a panel
 * of its own.
 */
export default function DatasetSwitch({ selected, onChange, counts }: Props) {
    return (
        <div
            id="dataset-switch"
            className="relative z-10 w-full bg-secondary mt-6 lg:mt-12 py-8 lg:py-10 scroll-mt-[50px]"
        >
            <div className="container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col gap-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">
                        Switch Dataset
                    </p>
                    <h2 id="dataset-switch-heading" className="text-2xl lg:text-3xl text-white">
                        Explore this outbreak by
                    </h2>
                </div>

                <div
                    role="group"
                    aria-labelledby="dataset-switch-heading"
                    className="flex flex-col sm:flex-row gap-1 rounded-2xl sm:rounded-full bg-white/10 p-1.5 ring-1 ring-white/20"
                >
                    {options.map(({ dataset, label }) => {
                        const isSelected = dataset === selected

                        return (
                            <button
                                key={dataset}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => onChange(dataset)}
                                className={`
                                    flex items-center justify-between sm:justify-start gap-3 rounded-xl sm:rounded-full px-6 py-3 text-base lg:text-lg font-medium transition-colors
                                    focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary
                                    ${isSelected ? 'bg-primary text-secondary cursor-default' : 'text-white hover:bg-white/10'}
                                `}
                            >
                                {label}
                                {counts[dataset] !== null && (
                                    <span
                                        className={`rounded-full px-2.5 text-sm font-bold ${
                                            isSelected ? 'bg-secondary text-white' : 'bg-white/15 text-white'
                                        }`}
                                    >
                                        {counts[dataset]?.toLocaleString()}
                                    </span>
                                )}
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
