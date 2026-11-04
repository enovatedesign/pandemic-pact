'use client'

import { Tab, TabGroup, TabList } from '@headlessui/react'

import { DatasetKey } from '../helpers/datasets'

interface Props {
    selected: DatasetKey
    onChange: (dataset: DatasetKey) => void
    counts: Record<DatasetKey, number | null>
}

const options: { dataset: DatasetKey; label: string }[] = [
    { dataset: 'grants', label: 'Grant funding' },
    { dataset: 'clinical-trials', label: 'Clinical trials' },
]

/** Picks which dataset drives the sidebar and visualisations below it. */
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
                    <p className="text-2xl lg:text-3xl text-white">
                        Explore this outbreak by
                    </p>
                </div>

                <TabGroup
                    selectedIndex={options.findIndex(option => option.dataset === selected)}
                    onChange={index => onChange(options[index].dataset)}
                >
                    <TabList
                        aria-label="Dataset"
                        className="flex flex-col sm:flex-row gap-1 rounded-2xl sm:rounded-full bg-white/10 p-1.5 ring-1 ring-white/20"
                    >
                        {options.map(({ dataset, label }) => (
                            <Tab
                                key={dataset}
                                className={({ selected }) => `
                                    flex items-center justify-between sm:justify-start gap-3 rounded-xl sm:rounded-full px-6 py-3 text-base lg:text-lg font-medium transition-colors
                                    ${selected ? 'bg-primary text-secondary cursor-default' : 'text-white hover:bg-white/10'}
                                `}
                            >
                                {({ selected }) => (
                                    <>
                                        {label}
                                        {counts[dataset] !== null && (
                                            <span
                                                className={`rounded-full px-2.5 text-sm font-bold ${
                                                    selected ? 'bg-secondary text-white' : 'bg-white/15 text-white'
                                                }`}
                                            >
                                                {counts[dataset]?.toLocaleString()}
                                            </span>
                                        )}
                                    </>
                                )}
                            </Tab>
                        ))}
                    </TabList>
                </TabGroup>
            </div>
        </div>
    )
}
