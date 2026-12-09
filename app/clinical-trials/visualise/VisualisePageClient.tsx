'use client'

import { useMemo } from 'react'

import SharedFiltersLoader from '@/app/visualise/components/SharedFiltersLoader'
import Layout from '../../components/Layout'
import { GlobalFilterContext } from '../../helpers/filters'
import { AnnouncementProps } from '../../helpers/types'
import { ShareableStateContext } from '../../helpers/share'
import useClinicalTrialsDataset from '../../hooks/useClinicalTrialsDataset'

import JumpCards from '../../visualise/components/JumpCards'
import ScrollJumpBar from '../../visualise/components/ScrollJumpBar'
import { clinicalTrialsJumpCards } from './jumpCards'
import ClinicalTrialsVisualisations from './ClinicalTrialsVisualisations'

interface Props {
    title: string
    summary?: string
    announcements: AnnouncementProps[]
}

export default function VisualisePageClient({ title, summary, announcements }: Props) {
    const {
        pageDataset,
        globallyFilteredDataset,
        selectedFilters,
        setSelectedFilters,
        excludeLinkedTrials,
        setExcludeLinkedTrials,
        datasetStatus,
        retryDataset,
        sidebar,
    } = useClinicalTrialsDataset()

    // "Exclude linked trials" isn't part of the filter set, so it has to be
    // handed to the share button separately to survive a share link.
    const shareableState = useMemo(
        () => ({ shareableState: { excludeLinkedTrials } }),
        [excludeLinkedTrials],
    )

    return (
        <GlobalFilterContext.Provider
            value={{
                filters: selectedFilters,
                grants: globallyFilteredDataset,
                completeDataset: pageDataset,
                datasetStatus,
                retryDataset,
            }}
        >
            <SharedFiltersLoader
                onSharedState={sharedState => {
                    setSelectedFilters(sharedState.filters)
                    setExcludeLinkedTrials(Boolean(sharedState.shareableState.excludeLinkedTrials))
                }}
            />

            <ShareableStateContext.Provider value={shareableState}>
                <Layout
                    title={title}
                    summary={summary}
                    sidebar={sidebar}
                    announcements={announcements}
                >
                    <ScrollJumpBar items={clinicalTrialsJumpCards()} />

                    <JumpCards
                        items={clinicalTrialsJumpCards()}
                        gridClassName="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    />

                    <ClinicalTrialsVisualisations />
                </Layout>
            </ShareableStateContext.Provider>
        </GlobalFilterContext.Provider>
    )
}
