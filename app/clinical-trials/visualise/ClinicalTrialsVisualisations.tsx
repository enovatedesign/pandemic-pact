'use client'

import { useContext, useRef } from 'react'
import { Tooltip, TooltipRefProps } from 'react-tooltip'

import GeographicDistribution from './visualisations/GeographicDistribution'
import AnnualRegistrationsByDisease from './visualisations/AnnualRegistrationsByDisease'
import PhaseDevelopmentStage from './visualisations/PhaseDevelopmentStage'
import InterventionByPathogenFamily from './visualisations/InterventionByPathogenFamily'
import EbolaResearchPrioritiesCard from '../../components/EbolaResearchPrioritiesCard'
import { EBOLA_BVD_OUTBREAK_ID } from '../../helpers/outbreaks'
import { GlobalFilterContext } from '../../helpers/filters'
import { TooltipContext, sharedTooltipStyle } from '../../helpers/tooltip'
import LiveAnnouncement from '../../components/LiveAnnouncement'
import LoadFailed from '../../components/LoadFailed'

interface Props {
    outbreakId?: string
}

/** The clinical trials visualisation cards, read from the surrounding GlobalFilterContext. */
export default function ClinicalTrialsVisualisations({ outbreakId }: Props) {
    // The Ebola priorities bar list opens its hover tooltip through this shared
    // ref, as it does in the awards stack; without it the hover does nothing.
    const tooltipRef = useRef<TooltipRefProps>(null)
    const { datasetStatus, retryDataset } = useContext(GlobalFilterContext)

    // The charts area stays on the page while the error swaps out, so focus has
    // somewhere to go when "Try again" disappears.
    const chartsRef = useRef<HTMLDivElement>(null)

    const retryCharts = () => {
        chartsRef.current?.focus()
        retryDataset?.()
    }

    const gridClasses = 'grid grid-cols-1 gap-6 lg:gap-12'

    return (
        <TooltipContext.Provider value={{ tooltipRef }}>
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

                {datasetStatus === 'failed' && retryDataset && (
                    <LoadFailed
                        title="The charts couldn't be loaded"
                        message="We couldn't load the data for these charts. Please try again in a moment."
                        onRetry={retryCharts}
                    />
                )}

                <div className={`${gridClasses} mt-6`}>
                    <GeographicDistribution />
                    <AnnualRegistrationsByDisease />
                    {outbreakId === EBOLA_BVD_OUTBREAK_ID && (
                        <EbolaResearchPrioritiesCard dataset="clinical-trials" />
                    )}
                    <PhaseDevelopmentStage />
                    <InterventionByPathogenFamily />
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
        </TooltipContext.Provider>
    )
}
