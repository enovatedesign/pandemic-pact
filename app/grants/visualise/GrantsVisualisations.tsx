'use client'

import { useContext, useRef } from 'react'
import { Tooltip, TooltipRefProps } from 'react-tooltip'

import GrantsByMpoxResearchPriorityCard from '../../components/GrantsByMpoxResearchPriority'
import GrantsByResearchCategoryCard from '../../components/GrantsByResearchCategory/Card'
import GrantsByCountryWhereResearchWasConductedCard from '../../components/GrantsByCountryWhereResearchWasConducted/Card'
import GrantsPerResearchCategoryByRegion from '../../components/GrantsPerResearchCategoryByRegion'
import RegionalFlowOfGrantsCard from '../../components/RegionalFlowOfGrantsCard'
import FundingAmountsForEachResearchCategoryOverTime from '../../components/FundingAmountsForEachResearchCategoryOverTime/FundingAmountsForEachResearchCategoryOverTime'
import GrantsByDiseaseCard from '../../components/GrantsByDisease/Card'
import ClinicalTrialsTherapeuticsAndVaccines from '../../components/ClinicalTrialsTherapeuticsAndVaccines/Card'
import MarburgResearchAndPolicyRoadmaps from '../../components/MarburgResearchAndPolicyRoadmaps'
import GrantsByWHOMpoxRoadmap from '../../components/GrantsByWHOMpoxRoadmap'
import EbolaResearchPrioritiesCard from '../../components/EbolaResearchPrioritiesCard'
import { GlobalFilterContext } from '../../helpers/filters'
import { TooltipContext, sharedTooltipStyle } from '../../helpers/tooltip'
import LiveAnnouncement from '../../components/LiveAnnouncement'
import LoadFailed from '../../components/LoadFailed'
import { DiseaseLabel } from '../../helpers/types'
import { EBOLA_BVD_OUTBREAK_ID } from '../../helpers/outbreaks'

interface Props {
    outbreak?: boolean
    diseaseLabel?: DiseaseLabel
    outbreakId?: string
}

/** The grants visualisation cards, read from the surrounding GlobalFilterContext. */
export default function GrantsVisualisations({
    outbreak = false,
    diseaseLabel,
    outbreakId,
}: Props) {
    const tooltipRef = useRef<TooltipRefProps>(null)
    const { datasetStatus, retryDataset } = useContext(GlobalFilterContext)

    // The charts area stays on the page while the error swaps out, so focus has
    // somewhere to go when "Try again" disappears.
    const chartsRef = useRef<HTMLDivElement>(null)

    const retryCharts = () => {
        chartsRef.current?.focus()
        retryDataset?.()
    }

    const gridClasses = 'grid grid-cols-1 gap-6 lg:gap-12 scroll-mt-[50px]'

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
                    <div id="disease" className={gridClasses}>
                        <GrantsByDiseaseCard outbreak={outbreak} />
                    </div>

                    {diseaseLabel ? (
                        diseaseLabel === 'mpox' ? (
                            <>
                                <div
                                    id="grants-by-who-mpox-roadmap"
                                    className={gridClasses}
                                >
                                    <GrantsByWHOMpoxRoadmap />
                                </div>
                                <div
                                    id="research-categories-policy-roadmaps"
                                    className={gridClasses}
                                >
                                    <GrantsByMpoxResearchPriorityCard />
                                </div>
                            </>
                        ) : diseaseLabel === 'Marburg virus disease' ? (
                            <>
                                <div id="marburg-research-policy-and-roadmaps" className={gridClasses}>
                                    <MarburgResearchAndPolicyRoadmaps />
                                </div>

                                <div
                                    id="research-categories"
                                    className={gridClasses}
                                >
                                    <GrantsByResearchCategoryCard />
                                </div>
                            </>
                        ) : outbreakId === EBOLA_BVD_OUTBREAK_ID ? (
                            <>
                                <div id="ebola-corc-priorities" className={gridClasses}>
                                    <EbolaResearchPrioritiesCard />
                                </div>

                                <div
                                    id="research-categories"
                                    className={gridClasses}
                                >
                                    <GrantsByResearchCategoryCard />
                                </div>
                            </>
                        ) : (
                            <div
                                id="research-categories"
                                className={gridClasses}
                            >
                                <GrantsByResearchCategoryCard />
                            </div>
                        )
                    ) : (
                        <div
                            id="research-categories"
                            className={gridClasses}
                        >
                            <GrantsByResearchCategoryCard />
                        </div>
                    )}

                    <div id="clinical-trials">
                        <ClinicalTrialsTherapeuticsAndVaccines/>
                    </div>

                    <div
                        id="geographical-distribution"
                        className={gridClasses}
                    >
                        <GrantsByCountryWhereResearchWasConductedCard />

                        <GrantsPerResearchCategoryByRegion />

                        <RegionalFlowOfGrantsCard />
                    </div>

                    <div id="annual-trends" className={gridClasses}>
                        <FundingAmountsForEachResearchCategoryOverTime />
                    </div>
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
