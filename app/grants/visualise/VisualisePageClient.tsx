'use client'

import { Suspense, useEffect } from 'react'

import Layout from '../../components/Layout'
import { GlobalFilterContext } from '../../helpers/filters'
import { AnnouncementProps } from '../../helpers/types'
import useGrantsDataset from '../../hooks/useGrantsDataset'
import useSharedVisualiseState from '../../hooks/useSharedVisualiseState'

import VisualisationCardLinks from '@/app/visualise/components/VisualisationCardLinks'
import VisualisationJumpMenu from '@/app/visualise/components/VisualisationJumpMenu'
import GrantsVisualisations from './GrantsVisualisations'

interface VisualisationPageProps {
    title: string
    summary?: string
    announcements: AnnouncementProps[]
}

const VisualisePageClientComponent = ({
    title,
    summary,
    announcements,
}: VisualisationPageProps) => {
    const { sharedFiltersId, sharedState } = useSharedVisualiseState()

    const {
        pageDataset,
        globallyFilteredDataset,
        selectedFilters,
        setSelectedFilters,
        sidebar,
    } = useGrantsDataset({ sharedFiltersId })

    useEffect(() => {
        if (sharedState) {
            setSelectedFilters(sharedState.filters)
        }
    }, [sharedState, setSelectedFilters])

    return (
        <GlobalFilterContext.Provider
            value={{
                filters: selectedFilters,
                grants: globallyFilteredDataset,
                completeDataset: pageDataset,
            }}
        >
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

const VisualisePageClient = (props: VisualisationPageProps) => (
    <Suspense fallback={<div>Loading...</div>}>
        <VisualisePageClientComponent {...props} />
    </Suspense>
)

export default VisualisePageClient
