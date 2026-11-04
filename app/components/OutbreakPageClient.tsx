'use client'

import { ReactNode, Suspense, useCallback, useContext, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { SwitchHorizontalIcon } from '@heroicons/react/solid'

import Layout from './Layout'
import LoadingSpinner from './LoadingSpinner'
import DatasetSwitch from './DatasetSwitch'
import OutbreakDatasetsOverview from './OutbreakDatasetsOverview'
import {
    emptyFilters,
    filterRecords,
    FixedSelectOptionContext,
    GlobalFilterContext,
} from '../helpers/filters'
import { ShareableStateContext } from '../helpers/share'
import { DatasetKey } from '../helpers/datasets'
import { AnnouncementProps, DiseaseLabel } from '../helpers/types'
import useGrantsDataset from '../hooks/useGrantsDataset'
import useClinicalTrialsDataset from '../hooks/useClinicalTrialsDataset'
import useSharedVisualiseState from '../hooks/useSharedVisualiseState'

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

function OutbreakPageClientComponent({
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
    const params = useSearchParams()

    const { sharedFiltersId, sharedState } = useSharedVisualiseState()

    const grants = useGrantsDataset({
        outbreak: true,
        outbreakId,
        totalsInfoIconText,
        sharedFiltersId,
    })

    const trials = useClinicalTrialsDataset({
        enabled: showClinicalTrials,
        outbreak: true,
    })

    const { outbreakSelectOptions } = useContext(FixedSelectOptionContext)

    // The grants page scope is only the outbreak tag; the pinned hierarchy is
    // applied as a sidebar filter. Apply it here too so the overview and the
    // switch count grants the same way the trials hook counts trials.
    const outbreakGrants = useMemo(
        () => filterRecords(grants.pageDataset, emptyFilters(outbreakSelectOptions), outbreakSelectOptions),
        [grants.pageDataset, outbreakSelectOptions],
    )

    // Read from the URL once, so a reload or a shared URL opens on the same tab.
    const [dataset, setDatasetState] = useState<DatasetKey>(() =>
        showClinicalTrials && params.get(datasetParam) === 'clinical-trials'
            ? 'clinical-trials'
            : 'grants',
    )

    // Rendering a dataset's charts takes long enough to freeze the page, so the
    // switch responds at once and the charts follow from this deferred value,
    // rendered in the background behind a spinner.
    const renderedDataset = useDeferredValue(dataset)
    const switching = dataset !== renderedDataset

    const setDataset = useCallback(
        (next: DatasetKey) => {
            setDatasetState(next)

            const nextParams = new URLSearchParams(params.toString())

            if (next === 'grants') {
                nextParams.delete(datasetParam)
            } else {
                nextParams.set(datasetParam, next)
            }

            const query = nextParams.toString()

            // The native history API updates the URL without a router navigation.
            window.history.replaceState(null, '', query ? `${pathname}?${query}` : pathname)
        },
        [params, pathname],
    )

    const { setSelectedFilters: setGrantsFilters } = grants
    const { setSelectedFilters: setTrialsFilters, setExcludeLinkedTrials } = trials

    // Share links written before trials were on outbreak pages carry no dataset,
    // and those filters are grants filters.
    useEffect(() => {
        if (!sharedState) {
            return
        }

        if (showClinicalTrials && sharedState.shareableState.dataset === 'clinical-trials') {
            setTrialsFilters(sharedState.filters)
            setExcludeLinkedTrials(Boolean(sharedState.shareableState.excludeLinkedTrials))
            setDataset('clinical-trials')
        } else {
            setGrantsFilters(sharedState.filters)
        }
        // Restore once per loaded share link, not on every URL change setDataset tracks.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sharedState])

    const active = renderedDataset === 'clinical-trials' ? trials : grants

    // Memoised so the urgent render of a switch leaves every chart untouched.
    const filterContext = useMemo(
        () => ({
            filters: active.selectedFilters,
            grants: active.globallyFilteredDataset,
            completeDataset: active.pageDataset,
        }),
        [active.selectedFilters, active.globallyFilteredDataset, active.pageDataset],
    )

    const visualisations = useMemo(
        () =>
            renderedDataset === 'clinical-trials' ? (
                <ClinicalTrialsVisualisations />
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
                            items={clinicalTrialsJumpCards(true)}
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
                                grants={outbreakGrants}
                                trials={trials.pageDataset}
                                loading={grants.loadingDataset || trials.loadingDataset}
                            />

                            <DatasetSwitch
                                selected={dataset}
                                onChange={setDataset}
                                counts={{
                                    grants: grants.loadingDataset ? null : outbreakGrants.length,
                                    'clinical-trials': trials.loadingDataset ? null : trials.pageDataset.length,
                                }}
                            />

                            {dataset === 'clinical-trials' ? (
                                <JumpCards
                                    items={clinicalTrialsJumpCards(true)}
                                    gridClassName="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                                />
                            ) : (
                                <VisualisationCardLinks outbreak={true} disease={diseaseLabel} />
                            )}
                        </>
                    )}

                    <div className="relative">
                        {switching && (
                            <div className="absolute inset-0 z-30 flex justify-center">
                                <div className="sticky top-1/3 h-fit mt-12 flex items-center gap-3 rounded-xl bg-white px-6 py-4 shadow-lg text-secondary">
                                    <LoadingSpinner className="size-8 animate-spin text-primary" />
                                    Loading {dataset === 'clinical-trials' ? 'clinical trials' : 'grant funding'}
                                </div>
                            </div>
                        )}

                        <div className={switching ? 'opacity-30 pointer-events-none' : undefined}>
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
        <div className="text-white w-full p-4 rounded-xl bg-gradient-to-l from-primary/20 shadow-[inset_0_0_10px_rgba(98,213,209,0.25)]">
            <p className="flex flex-col gap-1">
                <span className="text-xs font-bold text-gray-300 uppercase">
                    Loading Dataset
                </span>
                <LoadingSpinner className="size-9 animate-spin shrink-0 text-primary" />
            </p>
        </div>
    ),
    closedContent: (
        <LoadingSpinner className="size-6 animate-spin text-primary self-center" />
    ),
}

export default function OutbreakPageClient(props: Props) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OutbreakPageClientComponent {...props} />
        </Suspense>
    )
}
