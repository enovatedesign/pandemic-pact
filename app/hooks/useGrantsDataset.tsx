'use client'

import { useContext, useEffect, useMemo, useState } from 'react'

import FilterSidebar from '../components/FilterSidebar'
import BvdResearchOnlySwitch from '../components/EbolaResearchPriorities/BvdResearchOnlySwitch'
import {
    availableFilters,
    countActiveFilters,
    emptyFilters,
    filterRecords,
    Filters,
    FixedSelectOptionContext,
    scopeToFixedHierarchy,
} from '../helpers/filters'

export const EBOLA_BVD_OUTBREAK_ID = 'OBK_EBL_202605_1'

interface Options {
    outbreak?: boolean
    outbreakId?: string
    totalsInfoIconText?: string
    sharedFiltersId?: string | null
}

/**
 * The grants dataset behind a visualise page: fetch, page scoping, filter state
 * and the sidebar that drives it.
 */
export default function useGrantsDataset({
    outbreak = false,
    outbreakId,
    totalsInfoIconText,
    sharedFiltersId = null,
}: Options) {
    const [completeDataset, setCompleteDataset] = useState([])

    const [loadingDataset, setLoadingDataset] = useState(true)

    const { outbreakSelectOptions } = useContext(FixedSelectOptionContext)

    useEffect(() => {
        fetch('/data/grants.json')
            .then(response => response.json())
            .then(data => {
                setCompleteDataset(data)
                setLoadingDataset(false)
            })
            .catch(error => console.error(error))
    }, [])

    // Apply any page-level constraints before user filters: on an outbreak page,
    // only grants tagged with the outbreak (when it has an ID) and inside its
    // pinned hierarchy. On all other pages, this is a no-op.
    const pageDataset = useMemo(() => {
        const tagged = outbreakId
            ? completeDataset.filter((grant: any) => grant.OutbreakIds?.includes(outbreakId))
            : completeDataset

        return outbreak ? scopeToFixedHierarchy(tagged, availableFilters(), outbreakSelectOptions) : tagged
    }, [completeDataset, outbreakId, outbreak, outbreakSelectOptions])

    // Define filters using useMemo to pass in the fixedSelectOptions
    // This ensures calculations are completed before rendering
    const filters = useMemo(() =>
        emptyFilters(outbreakSelectOptions),
        [outbreakSelectOptions]
    )

    const [selectedFilters, setSelectedFilters] = useState<Filters>(filters)

    const globallyFilteredDataset = useMemo(() =>
        filterRecords(pageDataset, selectedFilters, outbreakSelectOptions),
        [pageDataset, selectedFilters, outbreakSelectOptions],
    )

    const sidebar = useMemo(() => {
        const numberOfActiveFilters = countActiveFilters(selectedFilters)
        return {
            openContent: (
                <FilterSidebar
                    selectedFilters={selectedFilters}
                    setSelectedFilters={setSelectedFilters}
                    completeDataset={pageDataset}
                    globallyFilteredDataset={globallyFilteredDataset}
                    loadingDataset={loadingDataset}
                    sharedFiltersId={sharedFiltersId}
                    outbreak={outbreak}
                    totalsInfoIconText={totalsInfoIconText}
                    afterHierarchicalFilters={outbreakId === EBOLA_BVD_OUTBREAK_ID && (
                        <BvdResearchOnlySwitch
                            selectedFilters={selectedFilters}
                            setSelectedFilters={setSelectedFilters}
                        />
                    )}
                />
            ),
            closedContent: (
                <dl className="flex items-center justify-center self-center tracking-widest whitespace-nowrap gap-2 [writing-mode:vertical-lr]">
                    {globallyFilteredDataset.length < pageDataset.length ? (
                        <>
                            <dt className="text-white uppercase">
                                Filtered Awards Total
                            </dt>
                            <dd className="text-secondary bg-primary font-bold rounded-lg py-2 text-center">
                                {globallyFilteredDataset.length.toLocaleString()} /{' '}
                                {pageDataset.length.toLocaleString()}
                            </dd>
                        </>
                    ) : (
                        <>
                            <dt className="text-white uppercase">
                                Total awards
                            </dt>
                            <dd className="text-secondary bg-primary font-bold rounded-lg py-2 text-center">
                                {globallyFilteredDataset.length.toLocaleString()}
                            </dd>
                        </>
                    )}

                    {numberOfActiveFilters > 0 && (
                        <>
                            <dt className="text-white uppercase pt-4 mt-2 border-t-2 border-gray-500">
                                Filters
                            </dt>
                            <dd className="text-secondary bg-primary font-bold rounded-lg py-2 text-center">
                                {numberOfActiveFilters}
                            </dd>
                        </>
                    )}
                </dl>
            ),
        }
    }, [
        selectedFilters,
        pageDataset,
        globallyFilteredDataset,
        loadingDataset,
        sharedFiltersId,
        outbreak,
        outbreakId,
        totalsInfoIconText
    ])

    return {
        pageDataset,
        globallyFilteredDataset,
        selectedFilters,
        setSelectedFilters,
        loadingDataset,
        sidebar,
    }
}
