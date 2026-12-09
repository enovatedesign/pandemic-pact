import { ReactNode, useState, useContext, useMemo, useRef } from 'react'
import type { IconComponent } from '../helpers/types'
import { Tab, TabGroup, TabList } from '@headlessui/react'
import {
    GlobalFilterContext,
    countActiveFilters,
    getAvailableFilters,
} from '../helpers/filters'
import ExportMenu, { SubsetExport } from './ExportMenu/ExportMenu'
import InfoModal from './InfoModal'
import { animated } from '@react-spring/web'
import LogoInverted from './LogoInverted'
import NumberOfActiveFilters from './NumberOfActiveFilters'
import { ImageExportContext, ImageExportPreparer } from '../helpers/image-export'
import useEntranceAnimation from '../hooks/useEntranceAnimation'
import SkeletonBlock from './SkeletonBlock'

interface Props {
    id: string
    title: string
    subtitle?: string | ReactNode
    /** Partner logos shown in the top-right corner, beside the title. */
    logos?: ReactNode
    chartInstructions?: string
    footnote?: string | ReactNode
    infoModalContents?: ReactNode
    children?: ReactNode
    tabs?: Array<{
        tab: { icon: IconComponent; label: string }
        content: ReactNode
        /**
         * Adds a CSV item scoped to this tab's slice of the data. Without it the
         * export offers only the globally-filtered set, which for a tabbed chart
         * is wider than what's on screen.
         */
        subsetExport?: SubsetExport
    }>
    tabPrefixLabel?: string
    filenameToFetch?: string
    filteredFileName?: string
    /** Which dataset's filter schema to use for the active-filter labels tooltip. */
    dataset?: 'grants' | 'clinical-trials'
    /** Off for a chart that draws on more than one dataset, which has no single CSV to offer. */
    dataExport?: boolean
}

export default function VisualisationCard({
    id,
    title,
    subtitle,
    logos,
    chartInstructions,
    footnote,
    infoModalContents,
    children,
    tabs,
    tabPrefixLabel,
    filenameToFetch,
    filteredFileName,
    dataset,
    dataExport = true,
}: Props) {
    const { filters, datasetStatus = 'ready' } = useContext(GlobalFilterContext)

    const dataReady = datasetStatus === 'ready'

    const numberOfActiveFilters = countActiveFilters(filters)

    const [selectedTabIndex, setSelectedTabIndex] = useState<number>(0)

    const imageExportPreparers = useRef(new Set<ImageExportPreparer>())

    const imageExportContext = useMemo(() => ({
        registerPreparer: (preparer: ImageExportPreparer) => {
            imageExportPreparers.current.add(preparer)

            return () => {
                imageExportPreparers.current.delete(preparer)
            }
        },
        prepareForImageExport: async () => {
            const restores = await Promise.all([...imageExportPreparers.current].map(preparer => preparer()))

            return () => restores.forEach(restore => restore())
        },
    }), [])

    const [ref, springs] = useEntranceAnimation<HTMLDivElement>()

    const toolTipFilters = Object.entries(filters)
        .filter(([_, filter]) => filter.values.length > 0)
        .map(([key]) => key)

    const appliedFilterLabels = getAvailableFilters({ dataset })
        .filter(filter => toolTipFilters.includes(filter.field))
        .map(filter => filter.label)

    return (
        <ImageExportContext.Provider value={imageExportContext}>
            <animated.div id={id} ref={ref} style={springs} className="relative z-0 hover:z-50">
                <div
                    className="visualisation-card-wrapper flex flex-col items-start gap-y-6 h-full w-full bg-white p-6 lg:p-10 border-y-2 border-gray-200 lg:rounded-xl lg:border-2 relative"
                    aria-busy={datasetStatus === 'loading' || undefined}
                >
                    <div className="flex flex-col items-start gap-y-6">
                        <div className={logos ? 'w-full flex flex-col-reverse items-start gap-6 md:flex-row md:justify-between' : undefined}>
                            <div className="mr-16 z-10">
                                <h2 className="text-lg capitalize inline">
                                    {title}
                                </h2>{' '}
                                {infoModalContents && (
                                    <InfoModal customButtonClasses="align-middle -translate-y-[2px]">
                                        {infoModalContents}
                                    </InfoModal>
                                )}
                            </div>

                            {/* Clear the active-filters badge, which overlays the top-right corner */}
                            {logos && (
                                <div className={`shrink-0 flex items-center gap-x-6 ${numberOfActiveFilters > 0 ? 'mr-16' : ''}`}>
                                    {logos}
                                </div>
                            )}
                        </div>

                        <NumberOfActiveFilters 
                            id={id} 
                            numberOfActiveFilters={numberOfActiveFilters} 
                            appliedFilterLabels={appliedFilterLabels}
                        />

                        {subtitle && (
                            <p className="text-brand-grey-600 max-w-none prose prose-a:text-secondary">
                                {subtitle}
                            </p>
                        )}

                        {chartInstructions && (
                            <p className="text-brand-grey-600">
                                {chartInstructions}
                            </p>
                        )}
                    </div>

                    {/*
                      * Until the data is ready, the chart renders hidden with no
                      * data, so the card already takes up its own room, and a
                      * placeholder shows over it instead of a "no data" message.
                      * It pulses while loading and holds still if the load failed.
                      */}
                    <div className={`relative w-full flex flex-col items-start gap-y-6 ${dataReady ? '' : 'invisible'}`}>
                        {!dataReady && (
                            <div className={`visible absolute inset-0 ${datasetStatus === 'loading' ? 'motion-safe:animate-pulse' : ''}`}>
                                <SkeletonBlock className="h-full rounded-xl" />

                                {/* Read where the chart will be, so the card isn't silently empty */}
                                <span className="sr-only">
                                    {datasetStatus === 'loading' ? 'Loading chart…' : "This chart couldn't be loaded."}
                                </span>
                            </div>
                        )}

                        {children}

                        {tabs && tabs[selectedTabIndex].content}

                        <div
                            className={`ignore-in-image-export w-full flex ${
                                !tabs
                                    ? 'flex-col items-center md:flex-row-reverse md:justify-between'
                                    : 'flex-col-reverse md:flex-row-reverse md:justify-between'
                            } gap-y-4 justify-between items-center md:gap-y-0`}
                        >
                            <ExportMenu
                                chartSelector={`#${id}`}
                                imageFilename={id}
                                filenameToFetch={filenameToFetch}
                                filteredFileName={filteredFileName}
                                filterIdKey={dataset === 'clinical-trials' ? 'TrialID' : 'GrantID'}
                                subsetExport={tabs?.[selectedTabIndex]?.subsetExport}
                                dataExport={dataExport}
                            />

                            {tabs && (
                                <div className="flex flex-col items-center md:flex-row gap-2">
                                    {tabPrefixLabel && <p>{tabPrefixLabel}</p>}

                                    <TabGroup onChange={setSelectedTabIndex}>
                                        <TabList className="flex text-center gap-x-1 rounded-lg bg-gray-100 p-1">
                                            {tabs.map(({ tab }, index) => (
                                                <Tab
                                                    key={`${id}-tab-${index}`}
                                                    className={({ selected }) => `
                                                        w-full rounded-md px-2 py-1 text-sm font-medium leading-5
                                                        ${
                                                            selected
                                                                ? 'bg-brand-teal-700 text-white shadow cursor-default'
                                                                : 'hover:bg-gray-200 text-gray-600 hover:text-gray-600'
                                                        }
                                                    `}
                                                >
                                                    <div className="flex items-center">
                                                        <tab.icon className="w-5 h-5" />

                                                        <span className="ml-2 whitespace-nowrap">
                                                            {tab.label}
                                                        </span>
                                                    </div>
                                                </Tab>
                                            ))}
                                        </TabList>
                                    </TabGroup>
                                </div>
                            )}
                        </div>
                    </div>

                    {footnote && (
                        <p className="text-sm text-gray-600">{footnote}</p>
                    )}

                    <div className="image-export-footer w-full flex flex-row items-center gap-12 hidden">
                        <div className="grow">
                            <p className="font-bold italic text-sm text-gray-600">
                                This image is licensed under a Creative Commons
                                Attribution-ShareAlike 4.0 International
                                License.
                            </p>
                            <p className="mt-3 italic text-sm text-gray-600">
                                Pandemic PACT Research Programme, Award and
                                Evidence Gap Tracker by the Pandemic PACT Team
                                with GloPID-R and UKCDR (www.pandemicpact.org).
                            </p>
                        </div>

                        {/* Inline logo SVG so it's included in the image export */}
                        <LogoInverted className="w-40" />
                    </div>
                </div>
            </animated.div>
        </ImageExportContext.Provider>
    )
}
