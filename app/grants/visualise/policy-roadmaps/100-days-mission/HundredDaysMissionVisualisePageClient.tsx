'use client'

import { useMemo, useState, useRef, ReactNode } from 'react'
import { Tooltip, TooltipRefProps } from 'react-tooltip'

import { 
    emptyFilters,
    filterRecords,
    GlobalFilterContext,
    countActiveFilters,
    Filters,
 } from '@/app/helpers/filters'
import { TooltipContext, sharedTooltipStyle } from '@/app/helpers/tooltip'
import { AnnouncementProps, PolicyRoadmapEntryTypeHandle } from '@/app/helpers/types'

import SharedFiltersLoader from '@/app/visualise/components/SharedFiltersLoader'
import useDataset from '@/app/hooks/useDataset'
import LoadFailed from '@/app/components/LoadFailed'
import LiveAnnouncement from '@/app/components/LiveAnnouncement'
import Layout from '@/app/components/Layout'
import FilterSidebar from '@/app/components/FilterSidebar'
import VisualisationJumpMenu from '@/app/visualise/components/VisualisationJumpMenu'
import VisualisationCardLinks from '@/app/visualise/components/VisualisationCardLinks'
import ClinicalResearchGrants from './visualisations/ClinicalResearchGrants'
import StudyPopulations from './visualisations/StudyPopulations/StudyPopulations'
import GeographicalDistribution from './visualisations/GeographicalDistribution/GeographicalDistribution'
import ImplementationAndAccess from './visualisations/ImplementationAndAccess/ImplementationAndAccess'
import ClinicalTrials from './visualisations/ClinicalTrials/ClinicalTrials'
import CustomFilters from './CustomFilters'
import TableVisualisation from '../shared-visualisations/TableVisualisation'
import Image from 'next/image'

interface VisualisationPageProps {
    title: string
    summary?: string | ReactNode
    showSummary?: boolean
    announcements: AnnouncementProps[]
    children?: ReactNode
    typeHandle: PolicyRoadmapEntryTypeHandle
}

const HundredDaysMissionVisualisePageClient = ({
    title,
    summary,
    showSummary = true,
    announcements,
    children,
    typeHandle
}: VisualisationPageProps) => {
    const tooltipRef = useRef<TooltipRefProps>(null)

    const { data: completeDataset, status: datasetStatus, retry: retryDataset } = useDataset('/data/100-days-mission/grants.json')

    // The filter sidebar shows its loading state until the data is ready.
    const loadingDataset = datasetStatus !== 'ready'

    // The charts area stays on the page while the error swaps out, so focus has
    // somewhere to go when "Try again" disappears.
    const chartsRef = useRef<HTMLDivElement>(null)

    const retryCharts = () => {
        chartsRef.current?.focus()
        retryDataset()
    }


    const [sharedFiltersId, setSharedFiltersId] = useState<string | null>(null)
    
    // Define filters using useMemo to pass in the fixedSelectOptions
    // This ensures calculations are completed before rendering 
    const filters = useMemo(() => 
        emptyFilters(undefined, typeHandle), 
        [typeHandle]
    ) 
    
    const [selectedFilters, setSelectedFilters] = useState<Filters>(filters)
    

    const globallyFilteredDataset = useMemo(() => 
        filterRecords(completeDataset, selectedFilters),
        [completeDataset, selectedFilters],
    )

    const BottomContent = () => (
        <Image
            src="/images/interface/hundred-days-mission-logo.jpg"
            width={350}
            height={230}
            alt="Hundred days mission logo"
            className="w-full rounded-xl"
        />
    )
    
    const sidebar = useMemo(() => {
        const numberOfActiveFilters = countActiveFilters(selectedFilters)
        return {
            openContent: (
                <FilterSidebar
                    selectedFilters={selectedFilters}
                    setSelectedFilters={setSelectedFilters}
                    completeDataset={completeDataset}
                    globallyFilteredDataset={globallyFilteredDataset}
                    loadingDataset={loadingDataset}
                    sharedFiltersId={sharedFiltersId}
                    showHierarchicalFilters={false}
                    policyRoadmapEntryType={typeHandle}
                    customFilters={<CustomFilters 
                            selectedFilters={selectedFilters} 
                            setSelectedFilters={setSelectedFilters}
                        />
                    }
                    bottomContent={<BottomContent/>}
                />
            ),
            closedContent: (
                <dl className="flex items-center justify-center self-center tracking-widest whitespace-nowrap gap-2 [writing-mode:vertical-lr]">
                    {globallyFilteredDataset.length < completeDataset.length ? (
                        <>
                            <dt className="text-white uppercase">
                                Filtered Awards Total
                            </dt>
                            <dd className="text-secondary bg-primary font-bold rounded-lg py-2 text-center">
                                {globallyFilteredDataset.length.toLocaleString()} /{' '}
                                {completeDataset.length.toLocaleString()}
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
        completeDataset, 
        globallyFilteredDataset, 
        loadingDataset, 
        sharedFiltersId, 
        typeHandle
    ])

    const gridClasses = 'grid grid-cols-1 gap-6 lg:gap-12 scroll-mt-[50px]'

    return (
        <GlobalFilterContext.Provider
            value={{
                filters: selectedFilters,
                grants: globallyFilteredDataset,
                completeDataset,
                datasetStatus,
            }}
        >
            <SharedFiltersLoader
                onSharedFiltersId={setSharedFiltersId}
                onSharedState={sharedState => setSelectedFilters(sharedState.filters)}
            />

            <TooltipContext.Provider value={{ tooltipRef }}>
                <Layout
                    title={title}
                    showSummary={showSummary}
                    summary={summary}
                    sidebar={sidebar}
                    announcements={announcements}
                    mastheadStyle='policy-roadmap'
                >
                    <VisualisationJumpMenu
                        policyRoadmapEntryType={typeHandle}
                        outbreak={false}
                    />

                    <VisualisationCardLinks 
                        policyRoadmapEntryType={typeHandle}
                    />

                    {children}

                    <div
                        ref={chartsRef}
                        className="relative z-10 mx-auto my-6 lg:my-12 lg:container focus:outline-none"
                        id="visualisations-wrapper"
                        role="region"
                        aria-label="Charts"
                        tabIndex={-1}
                    >
                        {/* Read out once the charts have their data */}
                        <LiveAnnouncement message={datasetStatus === 'ready' ? 'Charts loaded' : ''} />

                        {datasetStatus === 'failed' && (
                            <LoadFailed
                                title="The charts couldn't be loaded"
                                message="We couldn't load the data for these charts. Please try again in a moment."
                                onRetry={retryCharts}
                            />
                        )}

                        <div className={`${gridClasses} mt-6`}>
                            <ClinicalResearchGrants/>

                            <TableVisualisation
                                id="pathogen"
                                title="Distribution of research awards by pathogen families and pathogen"
                                subtitle="Awards may fall under more than one family or pathogen"
                                columnHeadField="HundredDaysMissionResearchArea"
                                filenameToFetch='100-days-mission/100-days-mission-grants.csv'
                                filteredFileName='100-days-mission-filtered-grants.csv'
                            />
                
                            <ClinicalTrials/>
                
                            <StudyPopulations />
                
                            <GeographicalDistribution />

                            <ImplementationAndAccess />
                        </div>

                        <Tooltip
                            ref={tooltipRef}
                            imperativeModeOnly
                            noArrow
                            place="right-start"
                            offset={10}
                            variant="light"
                            opacity={1}
                            disableStyleInjection
                            style={sharedTooltipStyle}
                        />
                    </div>
                </Layout>
            </TooltipContext.Provider>
        </GlobalFilterContext.Provider>
    )
}

export default HundredDaysMissionVisualisePageClient
