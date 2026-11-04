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
            className="relative z-10 mx-auto lg:container flex flex-col items-start gap-3 scroll-mt-[50px]"
        >
            <p className="text-sm font-bold uppercase tracking-wider text-brand-grey-600">
                Switch Dataset
            </p>

            <TabGroup
                selectedIndex={options.findIndex(option => option.dataset === selected)}
                onChange={index => onChange(options[index].dataset)}
            >
                <TabList
                    aria-label="Dataset"
                    className="flex flex-wrap gap-1 rounded-full bg-white border-2 border-gray-200 p-1"
                >
                    {options.map(({ dataset, label }) => (
                        <Tab
                            key={dataset}
                            className={({ selected }) => `
                                flex items-center gap-2 rounded-full px-5 py-2 text-base font-medium
                                ${selected
                                    ? 'bg-secondary text-white cursor-default'
                                    : 'text-gray-600 hover:bg-gray-100'}
                            `}
                        >
                            {({ selected }) => (
                                <>
                                    {label}
                                    {counts[dataset] !== null && (
                                        <span
                                            className={`rounded-full px-2 text-sm font-bold ${
                                                selected ? 'bg-primary text-secondary' : 'bg-gray-100 text-gray-600'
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
    )
}
