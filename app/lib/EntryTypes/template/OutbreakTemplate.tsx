'use client'

import OutbreakPageClient from "../../../components/OutbreakPageClient"
import Matrix from "../../../components/ContentBuilder"
import { BlockSpacingContext } from "../../../components/ContentBuilder/BlockWrapper"
import { AnnouncementProps, CMSDiseaseFilter, CMSFamilyFilter, CMSStrainFilter } from "@/app/helpers/types"
import { FixedSelectOptionContext } from '@/app/helpers/filters'
import { useMemo, useState } from "react"
import hierarchyFilters from '../../../../public/manual-hierarchy-filters.json'

interface Props {
    data: any
    announcements: AnnouncementProps[]
}

export default function OutbreakTemplate({data, announcements}: Props) {
    const [outbreakLevel, setOutbreakLevel] = useState<number>(3)
    
    const { entry } = data

    const outbreakLabel = entry.outbreakDisease
    const outbreakId = entry.outbreakId

    const outbreakSelectOptions = useMemo(() => (
        buildOutbreakHierarchyStructure(outbreakLabel, setOutbreakLevel)
    ), [outbreakLabel])

    const outbreakContext = {
        outbreakSelectOptions,
        outbreakLevel
    }

    return (
        <FixedSelectOptionContext.Provider value={outbreakContext}>
            <OutbreakPageClient
                diseaseLabel={outbreakLabel}
                outbreakId={outbreakId}
                title={`OUTBREAK: ${entry.title}`}
                summary={entry.summary}
                showSummary={entry.showSummary}
                announcements={announcements}
                totalsInfoIconText={entry.totalsInfoIconText}
                showClinicalTrials={Boolean(entry.showClinicalTrials)}
            >
                {entry.bodyContent && entry.bodyContent.length > 0 && (
                    <BlockSpacingContext.Provider value="reduced">
                        <Matrix blocks={entry.bodyContent} />
                    </BlockSpacingContext.Provider>
                )}
            </OutbreakPageClient>
        </FixedSelectOptionContext.Provider>
    )
}

const buildOutbreakHierarchyStructure = (outbreakLabel: string, setOutbreakLevel: (level: number) => void) => {
    // Define base structure for hierarchy with blank labels and values
    let structure = {
        "Families": { label: '', value: '' },
        "Pathogens": { label: '', value: '' },
        "Diseases": { label: '', value: '' },
        "Strains": { label: '', value: '' }
    }
    
    // Map the disease and strain options to a variable
    const diseases: CMSDiseaseFilter[] = hierarchyFilters.flatMap(family => family.pathogens).flatMap(pathogen => pathogen.diseases)
    const strains: CMSStrainFilter[] = diseases.flatMap(disease => disease.strains)

    let level = 3 // Default disease level
    // Attempt to find the disease at the standard disease level
    let outbreak: CMSDiseaseFilter | CMSStrainFilter | CMSFamilyFilter | undefined = diseases.find(disease => disease.label === outbreakLabel)

    // If the disease doesnt exist, look at the strain level
    if (typeof outbreak === 'undefined') {
        outbreak = strains.find(strain => strain.label === outbreakLabel)

        // If the disease exists at the strain level, set the level to 4
        if (outbreak) {
            level = 4
        }
    }

    // If still not matched, fall back to the family level so a CMS editor can
    // pin an outbreak page to a whole family (e.g. "Hantaviridae") and let the
    // user drill into pathogen/disease/strain themselves.
    if (typeof outbreak === 'undefined') {
        outbreak = (hierarchyFilters as CMSFamilyFilter[]).find(family => family.label === outbreakLabel)

        if (outbreak) {
            level = 1
        }
    }

    setOutbreakLevel(level)
    // Build the structure to handle selected outbreaks from family, disease or strain levels
    if (outbreak) {
        switch (level) {
            // Family
            case 1:
                const familyOutbreak = outbreak as CMSFamilyFilter
                structure = {
                    ...structure,
                    "Families": {
                        label: familyOutbreak.label,
                        value: familyOutbreak.value
                    }
                }
                break;

            // Disease
            case 3:
                // Assign the correct types for this use case
                const diseaseOutbreak = outbreak as CMSDiseaseFilter
                structure = {
                    ...structure,
                    "Families": {
                        label: diseaseOutbreak.pathogen.family.label,
                        value: diseaseOutbreak.pathogen.family.value
                    },
                    "Pathogens": {
                        label: diseaseOutbreak.pathogen.label,
                        value: diseaseOutbreak.pathogen.value
                    },
                    "Diseases": {
                        label: diseaseOutbreak.label,
                        value: diseaseOutbreak.value
                    }
                } 
                break;
            
            // Strain
            case 4:
                // Assign the correct types for this use case
                const strainOutbreak = outbreak as CMSStrainFilter
                structure = {
                    "Families": {
                        label: strainOutbreak.disease.pathogen.family.label,
                        value: strainOutbreak.disease.pathogen.family.value
                    },
                    "Pathogens": {
                        label: strainOutbreak.disease.pathogen.label,
                        value: strainOutbreak.disease.pathogen.value
                    },
                    "Diseases": {
                        label: strainOutbreak.disease.label,
                        value: strainOutbreak.disease.value
                    },
                    "Strains": {
                        label: strainOutbreak.label, 
                        value: strainOutbreak.value
                    }
                } 
                break;
        
            default:
                structure
                break;
        }
    }

    return structure
}
