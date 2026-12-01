'use client'

import { useRef } from 'react'
import { Tooltip, TooltipRefProps } from 'react-tooltip'

import GeographicDistribution from './visualisations/GeographicDistribution'
import AnnualRegistrationsByDisease from './visualisations/AnnualRegistrationsByDisease'
import PhaseDevelopmentStage from './visualisations/PhaseDevelopmentStage'
import InterventionByPathogenFamily from './visualisations/InterventionByPathogenFamily'
import EbolaResearchPrioritiesCard from '../../components/EbolaResearchPrioritiesCard'
import { EBOLA_BVD_OUTBREAK_ID } from '../../helpers/outbreaks'
import { TooltipContext, sharedTooltipStyle } from '../../helpers/tooltip'

interface Props {
    outbreakId?: string
}

/** The clinical trials visualisation cards, read from the surrounding GlobalFilterContext. */
export default function ClinicalTrialsVisualisations({ outbreakId }: Props) {
    // The Ebola priorities bar list opens its hover tooltip through this shared
    // ref, as it does in the awards stack; without it the hover does nothing.
    const tooltipRef = useRef<TooltipRefProps>(null)

    const gridClasses = 'grid grid-cols-1 gap-6 lg:gap-12'

    return (
        <TooltipContext.Provider value={{ tooltipRef }}>
            <div
                className="relative z-10 mx-auto my-6 lg:my-12 lg:container"
                id="visualisations-wrapper"
            >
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
