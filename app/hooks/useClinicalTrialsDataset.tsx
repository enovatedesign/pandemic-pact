'use client'

import { useContext, useMemo, useState } from 'react'

import ClinicalTrialsFilterSidebar from '../clinical-trials/visualise/ClinicalTrialsFilterSidebar'
import {
    availableClinicalTrialsFilters,
    countActiveFilters,
    emptyClinicalTrialsFilters,
    filterRecords,
    Filters,
    FixedSelectOptionContext,
} from '../helpers/filters'
import { scopeToOutbreakPage } from '../helpers/outbreaks'
import useDataset from './useDataset'

interface Options {
    enabled?: boolean
    outbreak?: boolean
    outbreakId?: string
    totalsInfoIconText?: string
}

/**
 * The clinical trials dataset behind a visualise page: fetch, filter state, the
 * "exclude linked trials" switch and the sidebar that drives them. Nothing is
 * fetched until `enabled`, so a page that may never show trials pays nothing.
 */
export default function useClinicalTrialsDataset({
    enabled = true,
    outbreak = false,
    outbreakId,
    totalsInfoIconText,
}: Options = {}) {
    const { data: completeDataset, status: datasetStatus, retry: retryDataset } = useDataset(
        enabled ? '/data/clinical-trials/trials.json' : null,
    )

    // The filter sidebar shows its loading state until the data is ready.
    const loadingDataset = datasetStatus !== 'ready'

    const { outbreakSelectOptions } = useContext(FixedSelectOptionContext)
    const fixedSelectOptions = outbreak ? outbreakSelectOptions : undefined

    const [selectedFilters, setSelectedFilters] = useState<Filters>(() =>
        emptyClinicalTrialsFilters(fixedSelectOptions),
    )
    const [excludeLinkedTrials, setExcludeLinkedTrials] = useState(false)

    // On an outbreak page the outbreak and its pinned hierarchy are the page's
    // scope, not a user filter, so "total" means the trials inside that scope.
    const pageDataset = useMemo(
        () => scopeToOutbreakPage(completeDataset, availableClinicalTrialsFilters(), {
            outbreakId,
            fixedSelectOptions,
        }),
        [completeDataset, outbreakId, fixedSelectOptions],
    )

    const globallyFilteredDataset = useMemo(() => {
        let filtered = filterRecords(pageDataset, selectedFilters, fixedSelectOptions)

        if (excludeLinkedTrials) {
            filtered = filtered.filter((trial: any) => !trial.LinkedTrial)
        }

        return filtered
    }, [pageDataset, selectedFilters, fixedSelectOptions, excludeLinkedTrials])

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
                    totalsInfoIconText={totalsInfoIconText}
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
            totalsInfoIconText,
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
        datasetStatus,
        retryDataset,
        sidebar,
    }
}
