'use client'

import { useContext, useEffect, useMemo, useState } from 'react'

import ClinicalTrialsFilterSidebar from '../clinical-trials/visualise/ClinicalTrialsFilterSidebar'
import {
    countActiveFilters,
    emptyClinicalTrialsFilters,
    filterRecords,
    Filters,
    FixedSelectOptionContext,
} from '../helpers/filters'

interface Options {
    enabled?: boolean
    outbreak?: boolean
}

/**
 * The clinical trials dataset behind a visualise page: fetch, filter state, the
 * "exclude linked trials" switch and the sidebar that drives them. Nothing is
 * fetched until `enabled`, so a page that may never show trials pays nothing.
 */
export default function useClinicalTrialsDataset({
    enabled = true,
    outbreak = false,
}: Options = {}) {
    const [completeDataset, setCompleteDataset] = useState<any[]>([])
    const [loadingDataset, setLoadingDataset] = useState(true)

    const { outbreakSelectOptions } = useContext(FixedSelectOptionContext)
    const fixedSelectOptions = outbreak ? outbreakSelectOptions : undefined

    const [selectedFilters, setSelectedFilters] = useState<Filters>(() =>
        emptyClinicalTrialsFilters(fixedSelectOptions),
    )
    const [excludeLinkedTrials, setExcludeLinkedTrials] = useState(false)

    useEffect(() => {
        if (!enabled) {
            return
        }

        fetch('/data/clinical-trials/trials.json')
            .then(response => response.json())
            .then(data => {
                setCompleteDataset(data)
                setLoadingDataset(false)
            })
            .catch(error => console.error(error))
    }, [enabled])

    const globallyFilteredDataset = useMemo(() => {
        let filtered = filterRecords(completeDataset, selectedFilters, fixedSelectOptions)

        if (excludeLinkedTrials) {
            filtered = filtered.filter((trial: any) => !trial.LinkedTrial)
        }

        return filtered
    }, [completeDataset, selectedFilters, fixedSelectOptions, excludeLinkedTrials])

    // On an outbreak page the pinned hierarchy is the page's scope, not a user
    // filter, so "total" means the trials inside that scope.
    const pageDataset = useMemo(
        () =>
            fixedSelectOptions
                ? filterRecords(
                      completeDataset,
                      emptyClinicalTrialsFilters(fixedSelectOptions),
                      fixedSelectOptions,
                  )
                : completeDataset,
        [completeDataset, fixedSelectOptions],
    )

    const sidebar = useMemo(
        () => ({
            openContent: (
                <ClinicalTrialsFilterSidebar
                    selectedFilters={selectedFilters}
                    setSelectedFilters={setSelectedFilters}
                    completeDataset={pageDataset}
                    globallyFilteredDataset={globallyFilteredDataset}
                    loadingDataset={loadingDataset}
                    excludeLinkedTrials={excludeLinkedTrials}
                    setExcludeLinkedTrials={setExcludeLinkedTrials}
                    outbreak={outbreak}
                />
            ),
            closedContent: (
                <dl className="flex items-center justify-center self-center tracking-widest whitespace-nowrap gap-2 [writing-mode:vertical-lr]">
                    <dt className="text-white uppercase">
                        {globallyFilteredDataset.length < pageDataset.length
                            ? 'Filtered registrations'
                            : 'Total registrations'}
                    </dt>
                    <dd className="text-secondary bg-primary font-bold rounded-lg py-2 text-center">
                        {globallyFilteredDataset.length.toLocaleString()}
                        {globallyFilteredDataset.length < pageDataset.length &&
                            ` / ${pageDataset.length.toLocaleString()}`}
                    </dd>
                    {countActiveFilters(selectedFilters) > 0 && (
                        <>
                            <dt className="text-white uppercase pt-4 mt-2 border-t-2 border-gray-500">
                                Filters
                            </dt>
                            <dd className="text-secondary bg-primary font-bold rounded-lg py-2 text-center">
                                {countActiveFilters(selectedFilters)}
                            </dd>
                        </>
                    )}
                </dl>
            ),
        }),
        [
            selectedFilters,
            pageDataset,
            globallyFilteredDataset,
            loadingDataset,
            excludeLinkedTrials,
            outbreak,
        ],
    )

    return {
        pageDataset,
        globallyFilteredDataset,
        selectedFilters,
        setSelectedFilters,
        excludeLinkedTrials,
        setExcludeLinkedTrials,
        loadingDataset,
        sidebar,
    }
}
