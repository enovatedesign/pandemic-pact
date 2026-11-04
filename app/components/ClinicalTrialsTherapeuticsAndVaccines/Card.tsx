'use client'

import { useContext, useMemo, useState } from 'react'
import { ArrowLeftIcon } from '@heroicons/react/outline'

import { 
    convertSubCategoryDataToCategoryData, 
    prepareClinicalResearchSubCategoryData,
} from '@/app/helpers/bar-list'
import { GlobalFilterContext } from '@/app/helpers/filters'

import VisualisationCard from '../VisualisationCard'
import ClinicalTrialCategories from './ClinicalTrialCategories'
import ClinicalTrialSubCategories from './ClinicalTrialSubCategories'

const ClinicalTrialsTherapeuticsAndVaccines = () => {
    const [showSubCategories, setShowSubCategories] = useState<boolean>(false)
    
    const { grants } = useContext(GlobalFilterContext)

    const { categoryData, subCategoryData } = useMemo(() => {
        const subCategoryData = prepareClinicalResearchSubCategoryData(grants)

        return {
            // Convert the subcategory data into usable format for standard categories
            // This is done as the none clinical trial data uses select options, and standard functions throughout
            // However the clinical trial categories require a different approach to retrieve the related grants,
            // This ensures we have all the granular detail of subcategories first, and then format for categories
            categoryData: convertSubCategoryDataToCategoryData(subCategoryData),
            subCategoryData
        }
    }, [grants])
    
    const handleClick = () => {
        location.href = '#distribution-of-grants-by-clinical-trial-phase'
        setShowSubCategories(!showSubCategories)
    }

    const infoModalContents = (
        <>
            <p>
                This visualisation represents the research categories and sub-categories associated with clinical research, with all collected funding data aggregated and assigned to the respective categories.
            </p>
        </>
    )
    
    return (
        <VisualisationCard 
            id='distribution-of-clinical-research-grants-by-clinical-trial-phase'
            title='Distribution of Clinical Research Grants by Clinical Trial Phase / Development Stage'
            subtitle="The chart shows the number of grants awarded and the total funding allocated for clinical research across all diseases, categorized by trial intervention focus. Hover over each stacked bar to see a detailed breakdown by focus. Use the ‘view categories’ to explore clinical trial phases / development stages in more detail by intervention focus."
            infoModalContents={infoModalContents}
            footnote="Note that some clinical research may fall under multiple categories; although, these overlaps are not explicitly shown. For example, phases are displayed with “clinical characterisation” awards where they co-occurred with other interventions."
        >
            {!showSubCategories ? (
                <>
                    <ClinicalTrialCategories
                        chartData={categoryData}
                    />
                    <div className="flex justify-end w-full">
                        <button
                            className="self-start text-center font-medium rounded-full no-underline transition-colors duration-200 ease-in-out disabled:bg-disabled disabled:cursor-default disabled:hover:bg-disabled text-sm px-4 py-1 lg:text-base uppercase text-white bg-secondary hover:bg-secondary-lighter ignore-in-image-export"
                            onClick={handleClick}
                        >
                            View Categories
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-center items-center w-full">
                        <button onClick={handleClick} className="flex items-center">
                            <span className="cursor-pointer mr-4 bg-brand-grey-200 p-1.5 rounded-md shadow-lg">
                                <ArrowLeftIcon className="size-6 text-brand-grey-500" />
                            </span>
                        </button>

                        <p className="text-brand-grey-500">Viewing All Categories</p>
                    </div>
                    
                    <ClinicalTrialSubCategories subCategories={subCategoryData}/>
                </>
            )}
        </VisualisationCard>
    )
}

export default ClinicalTrialsTherapeuticsAndVaccines