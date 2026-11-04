'use client'

import GeographicDistribution from './visualisations/GeographicDistribution'
import AnnualRegistrationsByDisease from './visualisations/AnnualRegistrationsByDisease'
import PhaseDevelopmentStage from './visualisations/PhaseDevelopmentStage'
import InterventionByPathogenFamily from './visualisations/InterventionByPathogenFamily'

/** The clinical trials visualisation cards, read from the surrounding GlobalFilterContext. */
export default function ClinicalTrialsVisualisations() {
    const gridClasses = 'grid grid-cols-1 gap-6 lg:gap-12'

    return (
        <div
            className="relative z-10 mx-auto my-6 lg:my-12 lg:container"
            id="visualisations-wrapper"
        >
            <div className={`${gridClasses} mt-6`}>
                <GeographicDistribution />
                <AnnualRegistrationsByDisease />
                <PhaseDevelopmentStage />
                <InterventionByPathogenFamily />
            </div>
        </div>
    )
}
