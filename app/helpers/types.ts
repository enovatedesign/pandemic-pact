import type { ComponentType, SVGProps } from 'react'

/**
 * A Heroicons-style icon component, passed around as a value and rendered by the
 * receiver.
 *
 * Deliberately not `ElementType`: from @types/react 19 an unparameterised
 * `ElementType` resolves its props to `never`, so every `<Icon className=... />`
 * call site fails to compile. Naming the props the icons actually take fixes that
 * and keeps the contract honest.
 */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

export interface CardEntryProps {
    uri?: string,
    url?: string,
    title: string,
    summary: string
    thumbnailImage: {
        url: string,
        width: number,
        height: number,
        altText?: string | null,
    }
}

export type CardEntriesProps = Array<CardEntryProps>

export interface AnnouncementProps {
    /** Stable per-notice key for the dismissal cookie; comes from the matrix block. */
    id: string
    dateUpdated: string
    persistent: boolean
    text?: string
    target?: {
        text?: string
        url?: string
        newWindow: boolean
    }[]
}

export type DiseaseLabel = 'mpox' | 'H5N1' | 'Marburg virus disease' | 'Ebola' | 'default'

export type LocationType = 'Funder' | 'ResearchInstitution' | 'ResearchLocation'
export type rrnaLocationType = 'countries' | 'regions'

export interface MapControlState {
    displayKnownFinancialCommitments: boolean
    displayWhoRegions: boolean
    locationType: LocationType
}

export interface rrnaMapControlState {
    locationType: rrnaLocationType
    filteredResearchDomains: string[]
}

export interface FeatureProperties {
    id: string
    name: string
    colour: string
    totalGrants: number
    totalAmountCommitted: number
    totalJointGrants?: number
    totalJointAmountCommitted?: number
    jointFeatureProperties?: FeatureProperties[]
}

export interface ClinicalTrialCategoryPhase { 
    title: string
    value: string
    label: string 
}

export interface ClinicalTrialSubCategoryPhase { 
    value: string
    label: string 
}

export interface FixedSelectOptions {
    "Families": {
        label: string
        value: string
    }
    "Diseases": {
        label: string
        value: string
    }
    "Pathogens": {
        label: string
        value: string
    }
    "Strains"?: {
        label: string
        value: string
    }
}

export interface FixedOutbreakSelectOptions {
    outbreakSelectOptions: FixedSelectOptions
    outbreakLevel: number
}

export interface CMSFamilyFilter {
    label: string
    value: string
    pathogens: CMSPathogenFilter[]
}

export interface CMSPathogenFilter {
    label: string
    value: string
    family: {
        label: string
        value: string
    }
    diseases: CMSDiseaseFilter[]
}

export interface CMSDiseaseFilter {
    label: string
    value: string
    pathogen: {
        label: string
        value: string
        family: {
            label: string
            value: string
        }
    }
    strains: CMSStrainFilter[]
}

export interface CMSStrainFilter {
    label: string
    value: string
    disease: {
        label: string
        value: string
        pathogen: {
            label: string
            value: string
            family: {
                label: string
                value: string
            }
        }
    }
}
export type PolicyRoadmapEntryTypeHandle = 'hundredDaysMission' | 'pandemicIntelligence'