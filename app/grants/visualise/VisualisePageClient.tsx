'use client'

import { useState } from 'react'

import SharedFiltersLoader from '@/app/visualise/components/SharedFiltersLoader'
import Layout from '../../components/Layout'
import { GlobalFilterContext } from '../../helpers/filters'
import { AnnouncementProps } from '../../helpers/types'
import useGrantsDataset from '../../hooks/useGrantsDataset'

import VisualisationCardLinks from '@/app/visualise/components/VisualisationCardLinks'
import VisualisationJumpMenu from '@/app/visualise/components/VisualisationJumpMenu'
import GrantsVisualisations from './GrantsVisualisations'

interface VisualisationPageProps {
    title: string
    summary?: string
    announcements: AnnouncementProps[]
}

const VisualisePageClient = ({
    title,
    summary,
    announcements,
}: VisualisationPageProps) => {
    const [sharedFiltersId, setSharedFiltersId] = useState<string | null>(null)

    const {
        pageDataset,
        globallyFilteredDataset,
        selectedFilters,
        setSelectedFilters,
        datasetStatus,
        retryDataset,
        sidebar,
    } = useGrantsDataset({ sharedFiltersId })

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
                onSharedFiltersId={setSharedFiltersId}
                onSharedState={sharedState => setSelectedFilters(sharedState.filters)}
            />

            <Layout
                title={title}
                summary={summary}
                sidebar={sidebar}
                announcements={announcements}
            >
                <VisualisationJumpMenu />

                <VisualisationCardLinks />

                <GrantsVisualisations />
            </Layout>
        </GlobalFilterContext.Provider>
    )
}

export default VisualisePageClient
