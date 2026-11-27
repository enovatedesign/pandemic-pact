'use client'

import GeographicDistribution from './visualisations/GeographicDistribution'
import AnnualRegistrationsByDisease from './visualisations/AnnualRegistrationsByDisease'
import PhaseDevelopmentStage from './visualisations/PhaseDevelopmentStage'
import InterventionByPathogenFamily from './visualisations/InterventionByPathogenFamily'
import EbolaResearchPrioritiesCard from '../../components/EbolaResearchPrioritiesCard'
import { EBOLA_BVD_OUTBREAK_ID } from '../../helpers/outbreaks'

interface Props {
    outbreakId?: string
}

/** The clinical trials visualisation cards, read from the surrounding GlobalFilterContext. */
export default function ClinicalTrialsVisualisations({ outbreakId }: Props) {
    const gridClasses = 'grid grid-cols-1 gap-6 lg:gap-12'

    return (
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
        </div>
    )
}
