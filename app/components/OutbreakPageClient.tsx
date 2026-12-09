'use client'

import { ReactNode, startTransition, useCallback, useDeferredValue, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { SwitchHorizontalIcon } from '@heroicons/react/solid'

import Layout from './Layout'
import LoadingSpinner from './LoadingSpinner'
import { sidebarSummaryClasses, SidebarLoadingDataset } from './SidebarSummary'
import DatasetSwitch from './DatasetSwitch'
import OutbreakDatasetsOverview from './OutbreakDatasetsOverview'
import { GlobalFilterContext } from '../helpers/filters'
import { SharedState, ShareableStateContext } from '../helpers/share'
import { DatasetKey } from '../helpers/datasets'
import { AnnouncementProps, DiseaseLabel } from '../helpers/types'
import useGrantsDataset from '../hooks/useGrantsDataset'
import useClinicalTrialsDataset from '../hooks/useClinicalTrialsDataset'

import SharedFiltersLoader from '../visualise/components/SharedFiltersLoader'
import VisualisationCardLinks from '../visualise/components/VisualisationCardLinks'
import VisualisationJumpMenu from '../visualise/components/VisualisationJumpMenu'
import ScrollJumpBar from '../visualise/components/ScrollJumpBar'
import JumpCards from '../visualise/components/JumpCards'
import GrantsVisualisations from '../grants/visualise/GrantsVisualisations'
import ClinicalTrialsVisualisations from '../clinical-trials/visualise/ClinicalTrialsVisualisations'
import { clinicalTrialsJumpCards } from '../clinical-trials/visualise/jumpCards'

interface Props {
    title: string
    summary?: string
    showSummary?: boolean
    children?: ReactNode
    diseaseLabel?: DiseaseLabel
    outbreakId?: string
    announcements: AnnouncementProps[]
    totalsInfoIconText?: string
    showClinicalTrials?: boolean
}

const datasetParam = 'dataset'

export default function OutbreakPageClient({
    title,
    summary,
    showSummary = true,
    children,
    diseaseLabel,
    outbreakId,
    announcements,
    totalsInfoIconText,
    showClinicalTrials = false,
}: Props) {
    const pathname = usePathname()

    const [sharedFiltersId, setSharedFiltersId] = useState<string | null>(null)

    const grants = useGrantsDataset({
        outbreak: true,
        outbreakId,
        totalsInfoIconText,
        sharedFiltersId,
    })

    const trials = useClinicalTrialsDataset({
        enabled: showClinicalTrials,
        outbreak: true,
        outbreakId,
        totalsInfoIconText,
    })

    const [dataset, setDatasetState] = useState<DatasetKey>('grants')

    // Until the URL has been read, which dataset to show isn't known, so the
    // charts keep their loading state rather than flash up awards first.
    const [datasetRestored, setDatasetRestored] = useState(!showClinicalTrials)

    // Rendering a dataset's charts takes long enough to freeze the page, so the
    // switch responds at once and the charts follow from this deferred value,
    // rendered in the background behind a spinner.
    const renderedDataset = useDeferredValue(dataset)
    const switching = dataset !== renderedDataset

    const setDataset = useCallback(
        (next: DatasetKey) => {
            setDatasetState(next)

            const nextParams = new URLSearchParams(window.location.search)

            if (next === 'grants') {
                nextParams.delete(datasetParam)
            } else {
                nextParams.set(datasetParam, next)
            }

            const query = nextParams.toString()

            // The native history API updates the URL without a router navigation.
            window.history.replaceState(null, '', query ? `${pathname}?${query}` : pathname)
        },
        [pathname],
    )

    // Read from the URL once, so a reload or a shared URL opens on the same tab.
    // The page is prerendered without its query, so this arrives after the
    // first render. As a transition the charts swap in one go, without the
    // "switching" overlay a user's choice gets.
    const restoreDataset = (searchParams: URLSearchParams) => {
        startTransition(() => {
            if (showClinicalTrials && searchParams.get(datasetParam) === 'clinical-trials') {
                setDatasetState('clinical-trials')
            }

            setDatasetRestored(true)
        })
    }

    const { setSelectedFilters: setGrantsFilters } = grants
    const { setSelectedFilters: setTrialsFilters, setExcludeLinkedTrials } = trials

    // Share links written before trials were on outbreak pages carry no dataset,
    // and those filters are grants filters.
    const restoreSharedState = (sharedState: SharedState) => {
        if (showClinicalTrials && sharedState.shareableState.dataset === 'clinical-trials') {
            setTrialsFilters(sharedState.filters)
            setExcludeLinkedTrials(Boolean(sharedState.shareableState.excludeLinkedTrials))
            setDataset('clinical-trials')
        } else {
            setGrantsFilters(sharedState.filters)
        }
    }

    const active = renderedDataset === 'clinical-trials' ? trials : grants

    const switchingLabel = `Loading ${dataset === 'clinical-trials' ? 'clinical trials' : 'funding awards'}`

    // Memoised so the urgent render of a switch leaves every chart untouched.
    const filterContext = useMemo(
        () => ({
            filters: active.selectedFilters,
            grants: active.globallyFilteredDataset,
            completeDataset: active.pageDataset,
            datasetStatus: datasetRestored ? active.datasetStatus : 'loading' as const,
            retryDataset: active.retryDataset,
        }),
        [active.selectedFilters, active.globallyFilteredDataset, active.pageDataset, active.datasetStatus, active.retryDataset, datasetRestored],
    )

    const visualisations = useMemo(
        () =>
            renderedDataset === 'clinical-trials' ? (
                <ClinicalTrialsVisualisations outbreakId={outbreakId} />
            ) : (
                <GrantsVisualisations
                    outbreak={true}
                    diseaseLabel={diseaseLabel}
                    outbreakId={outbreakId}
                />
            ),
        [renderedDataset, diseaseLabel, outbreakId],
    )

    const shareableState = useMemo(
        () => ({
            shareableState:
                renderedDataset === 'clinical-trials'
                    ? { dataset: renderedDataset, excludeLinkedTrials: trials.excludeLinkedTrials }
                    : { dataset: renderedDataset },
        }),
        [renderedDataset, trials.excludeLinkedTrials],
    )

    return (
        <GlobalFilterContext.Provider value={filterContext}>
            <SharedFiltersLoader
                onSharedFiltersId={setSharedFiltersId}
                onSharedState={restoreSharedState}
                onSearchParams={restoreDataset}
            />

            <ShareableStateContext.Provider value={shareableState}>
                <Layout
                    title={title}
                    showSummary={showSummary}
                    summary={summary}
                    sidebar={switching ? switchingSidebar : active.sidebar}
                    outbreak={true}
                    announcements={announcements}
                >
                    {renderedDataset === 'clinical-trials' ? (
                        <ScrollJumpBar
                            items={clinicalTrialsJumpCards(true, outbreakId)}
                            actions={showClinicalTrials && switchDatasetLink}
                        />
                    ) : (
                        <VisualisationJumpMenu
                            outbreak={true}
                            disease={diseaseLabel}
                            actions={showClinicalTrials && switchDatasetLink}
                        />
                    )}

                    {!showClinicalTrials && (
                        <VisualisationCardLinks outbreak={true} disease={diseaseLabel} />
                    )}

                    {children}

                    {showClinicalTrials && (
                        <>
                            <OutbreakDatasetsOverview
                                grants={grants.pageDataset}
                                trials={trials.pageDataset}
                                statuses={{
                                    grants: grants.datasetStatus,
                                    'clinical-trials': trials.datasetStatus,
                                }}
                            />

                            <DatasetSwitch
                                selected={dataset}
                                onChange={setDataset}
                                counts={{
                                    grants: grants.loadingDataset ? null : grants.pageDataset.length,
                                    'clinical-trials': trials.loadingDataset ? null : trials.pageDataset.length,
                                }}
                            />

                            {dataset === 'clinical-trials' ? (
                                <JumpCards
                                    items={clinicalTrialsJumpCards(true, outbreakId)}
                                    gridClassName="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                                />
                            ) : (
                                <VisualisationCardLinks outbreak={true} disease={diseaseLabel} />
                            )}
                        </>
                    )}

                    <div className="relative" aria-busy={switching}>
                        {/* Always mounted so screen readers announce the text when it changes. */}
                        <p role="status" className="sr-only">
                            {switching && switchingLabel}
                        </p>

                        {switching && (
                            <div className="absolute inset-0 z-30 flex justify-center" aria-hidden="true">
                                <div className="sticky top-1/3 h-fit mt-12 flex items-center gap-3 rounded-xl bg-white px-6 py-4 shadow-lg text-secondary">
                                    <LoadingSpinner className="size-8 animate-spin text-primary" />
                                    {switchingLabel}
                                </div>
                            </div>
                        )}

                        {/* Inert so the stale charts can't be focused or used while the new ones render. */}
                        <div className={switching ? 'opacity-30' : undefined} inert={switching}>
                            {visualisations}
                        </div>
                    </div>
                </Layout>
            </ShareableStateContext.Provider>
        </GlobalFilterContext.Provider>
    )
}

const switchDatasetLink = (
    <a
        href="#dataset-switch"
        className="inline-flex items-center gap-2 rounded-full bg-secondary text-white uppercase py-2 px-4 hover:bg-secondary-lighter focus:bg-secondary-lighter focus:outline-none"
    >
        <span className="text-xs sm:text-sm font-medium">Switch Dataset</span>
        <SwitchHorizontalIcon className="h-5 w-5" aria-hidden="true" />
    </a>
)

const switchingSidebar = {
    openContent: (
        <div className={sidebarSummaryClasses}>
            <SidebarLoadingDataset />
        </div>
    ),
    closedContent: (
        <LoadingSpinner className="size-6 animate-spin text-primary self-center" />
    ),
}
