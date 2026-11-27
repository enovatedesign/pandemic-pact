import resolveConfig from 'tailwindcss/resolveConfig'
import tailwindConfig from '../../tailwind.config.js'
import { clinicalTrialPhaseLabels } from './clinical-trial-phases'

export const fullTailwindConfig: any = resolveConfig(tailwindConfig)

export const brandColours = fullTailwindConfig.theme.colors.brand

export const grantsAndAmountsBarChartColours = {
    grantsWithKnownAmountsColour: '#822738',
    grantsWithUnspecifiedAmountsColour: '#DF95A3',
    amountCommittedColour: brandColours.teal['700'],
}

export type Colours = { [key: string]: string }

export const researchCategoryColours: Colours = {
    '1': brandColours.blue['400'],
    '2': brandColours.teal['500'],
    '3': brandColours.green['500'],
    '4': brandColours.orange['500'],
    '5': brandColours.grey['400'],
    '6': brandColours.red['500'],
    '7': brandColours.yellow['600'],
    '8': brandColours.blue['700'],
    '9': brandColours.teal['700'],
    '10': brandColours.green['700'],
    '11': brandColours.orange['700'],
    '12': brandColours.grey['700'],
    '13': brandColours.red['700'],
}

export const researchCategoryDimColours: Colours = {
    '1': brandColours.blue['300'],
    '2': brandColours.teal['400'],
    '3': brandColours.green['400'],
    '4': brandColours.orange['400'],
    '5': brandColours.grey['300'],
    '6': brandColours.red['400'],
    '7': brandColours.yellow['400'],
    '8': brandColours.blue['600'],
    '9': brandColours.teal['600'],
    '10': brandColours.green['600'],
    '11': brandColours.orange['600'],
    '12': brandColours.grey['600'],
    '13': brandColours.red['600'],
}

export const allResearchCategoriesColour = brandColours.blue['DEFAULT']

export const researchSubCategoryColours: Colours = {
    '1a': brandColours.blue['400'],
    '1b': brandColours.teal['500'],
    '1c': brandColours.green['500'],
    '1d': brandColours.orange['500'],
    '1e': brandColours.grey['400'],
    '2a': brandColours.blue['400'],
    '2b': brandColours.teal['500'],
    '2c': brandColours.green['500'],
    '3a': brandColours.blue['400'],
    '3b': brandColours.teal['500'],
    '3c': brandColours.green['500'],
    '3d': brandColours.orange['500'],
    '4a': brandColours.blue['400'],
    '4b': brandColours.teal['500'],
    '4c': brandColours.green['500'],
    '4d': brandColours.orange['500'],
    '4e': brandColours.grey['400'],
    '5a': brandColours.blue['400'],
    '5b': brandColours.teal['500'],
    '5c': brandColours.green['500'],
    '5d': brandColours.orange['500'],
    '6a': brandColours.blue['400'],
    '6b': brandColours.teal['500'],
    '6c': brandColours.green['500'],
    '6d': brandColours.orange['500'],
    '6e': brandColours.grey['400'],
    '6f': brandColours.red['500'],
    '6g': brandColours.yellow['600'],
    '6h': brandColours.blue['700'],
    '6i': brandColours.teal['700'],
    '6j': brandColours.green['700'],
    '6k': brandColours.orange['700'],
    '7a': brandColours.blue['400'],
    '7b': brandColours.teal['500'],
    '7c': brandColours.green['500'],
    '7d': brandColours.orange['500'],
    '7e': brandColours.grey['400'],
    '7f': brandColours.red['500'],
    '7g': brandColours.yellow['600'],
    '7h': brandColours.blue['700'],
    '7i': brandColours.teal['700'],
    '7j': brandColours.green['700'],
    '7k': brandColours.orange['700'],
    '7l': brandColours.grey['700'],
    '8a': brandColours.blue['400'],
    '8b': brandColours.teal['500'],
    '8c': brandColours.green['500'],
    '8d': brandColours.orange['500'],
    '8e': brandColours.grey['400'],
    '8f': brandColours.red['500'],
    '9a': brandColours.blue['400'],
    '9b': brandColours.teal['500'],
    '9c': brandColours.green['500'],
    '9d': brandColours.orange['500'],
    '9e': brandColours.grey['400'],
    '10a': brandColours.blue['400'],
    '10b': brandColours.teal['500'],
    '10c': brandColours.green['500'],
    '10d': brandColours.orange['500'],
    '11a': brandColours.blue['400'],
    '11b': brandColours.teal['500'],
    '11c': brandColours.green['500'],
    '11d': brandColours.orange['500'],
    '11e': brandColours.grey['400'],
    '11f': brandColours.red['500'],
    '12a': brandColours.blue['400'],
    '12b': brandColours.teal['500'],
    '12c': brandColours.green['500'],
    '12d': brandColours.orange['500'],
    '13a': brandColours.blue['400'],
    '13b': brandColours.teal['500'],
    '13c': brandColours.green['500'],
    '13d': brandColours.orange['500'],
    '13e': brandColours.grey['400'],
    '13f': brandColours.red['500'],
    '13g': brandColours.yellow['600'],
    '13y': brandColours.blue['700'],
    '13z': brandColours.teal['700'],
}

export const researchSubCategoryDimColours: Colours = {
    '1a': brandColours.blue['300'],
    '1b': brandColours.teal['400'],
    '1c': brandColours.green['400'],
    '1d': brandColours.orange['400'],
    '1e': brandColours.grey['300'],
    '2a': brandColours.blue['300'],
    '2b': brandColours.teal['400'],
    '2c': brandColours.green['400'],
    '3a': brandColours.blue['300'],
    '3b': brandColours.teal['400'],
    '3c': brandColours.green['400'],
    '3d': brandColours.orange['400'],
    '4a': brandColours.blue['300'],
    '4b': brandColours.teal['400'],
    '4c': brandColours.green['400'],
    '4d': brandColours.orange['400'],
    '4e': brandColours.grey['300'],
    '5a': brandColours.blue['300'],
    '5b': brandColours.teal['400'],
    '5c': brandColours.green['400'],
    '5d': brandColours.orange['400'],
    '6a': brandColours.blue['300'],
    '6b': brandColours.teal['400'],
    '6c': brandColours.green['400'],
    '6d': brandColours.orange['400'],
    '6e': brandColours.grey['300'],
    '6f': brandColours.red['400'],
    '6g': brandColours.yellow['400'],
    '6h': brandColours.blue['600'],
    '6i': brandColours.teal['600'],
    '6j': brandColours.green['600'],
    '6k': brandColours.orange['600'],
    '7a': brandColours.blue['300'],
    '7b': brandColours.teal['400'],
    '7c': brandColours.green['400'],
    '7d': brandColours.orange['400'],
    '7e': brandColours.grey['300'],
    '7f': brandColours.red['400'],
    '7g': brandColours.yellow['400'],
    '7h': brandColours.blue['600'],
    '7i': brandColours.teal['600'],
    '7j': brandColours.green['600'],
    '7k': brandColours.orange['600'],
    '7l': brandColours.grey['600'],
    '8a': brandColours.blue['300'],
    '8b': brandColours.teal['400'],
    '8c': brandColours.green['400'],
    '8d': brandColours.orange['400'],
    '8e': brandColours.grey['300'],
    '8f': brandColours.red['400'],
    '9a': brandColours.blue['300'],
    '9b': brandColours.teal['400'],
    '9c': brandColours.green['400'],
    '9d': brandColours.orange['400'],
    '9e': brandColours.grey['300'],
    '10a': brandColours.blue['300'],
    '10b': brandColours.teal['400'],
    '10c': brandColours.green['400'],
    '10d': brandColours.orange['400'],
    '11a': brandColours.blue['300'],
    '11b': brandColours.teal['400'],
    '11c': brandColours.green['400'],
    '11d': brandColours.orange['400'],
    '11e': brandColours.grey['300'],
    '11f': brandColours.red['400'],
    '12a': brandColours.blue['300'],
    '12b': brandColours.teal['400'],
    '12c': brandColours.green['400'],
    '12d': brandColours.orange['400'],
    '13a': brandColours.blue['300'],
    '13b': brandColours.teal['400'],
    '13c': brandColours.green['400'],
    '13d': brandColours.orange['400'],
    '13e': brandColours.grey['300'],
    '13f': brandColours.red['400'],
    '13g': brandColours.yellow['400'],
    '13y': brandColours.blue['600'],
    '13z': brandColours.teal['600'],
}

export const diseaseColours: Colours = {
    "19065005": brandColours.blue['200'],
    "58868000": brandColours.teal['200'],
    "716585008": brandColours.green['200'],
    "840539006": brandColours.orange['200'],
    "398447004": brandColours.grey['200'],
    "868192004": brandColours.red['200'],
    "36188001": brandColours.yellow['200'],
    "302231008": brandColours.blue['300'],
    "186435004": brandColours.teal['300'],
    "37109004": brandColours.green['300'],
    "77503002": brandColours.orange['300'],
    "45901000087102": brandColours.grey['300'],
    "788903009": brandColours.red['300'],
    "3928002": brandColours.yellow['300'],
    "762725007": brandColours.blue['400'],
    "414093008": brandColours.teal['400'],
    "417093003": brandColours.green['400'],
    "38362002": brandColours.orange['400'],
    "16541001": brandColours.grey['400'],
    "359761005-120639003": brandColours.red['400'],
    "359761005-716864001": brandColours.yellow['400'],
    "43489008": brandColours.blue['500'],
    "442438000-01": brandColours.teal['500'],
    "1149091008": brandColours.green['500'],
    "442438000-02": brandColours.orange['500'],
    "713083002": brandColours.grey['500'],
    "H6": brandColours.red['500'],
    "450715004": brandColours.yellow['500'],
    "H10": brandColours.blue['600'],
    "H1N1": brandColours.teal['600'],
    "H2N2": brandColours.green['600'],
    "H3N2": brandColours.orange['600'],
    "H3N8": brandColours.grey['600'],
    "H5N8": brandColours.red['600'],
    "H5N1": brandColours.yellow['600'],
    "H5N6": brandColours.blue['700'],
    "H6N6": brandColours.teal['700'],
    "H7N7": brandColours.green['700'],
    "H7N3": brandColours.orange['700'],
    "H7N2": brandColours.grey['700'],
    "H7N9": brandColours.red['700'],
    "H10N3": brandColours.yellow['700'],
    "H10N7": brandColours.teal['DEFAULT'],
    "H10N8": brandColours.green['DEFAULT'],
    "H10N5": brandColours.orange['DEFAULT'],
    "406597005": brandColours.red['DEFAULT'],
    "773582002": brandColours.yellow['DEFAULT'],
    "402917003": brandColours.grey['DEFAULT'],
    "722401001": brandColours.blue['500'],
    "111852003": brandColours.teal['500'],
    "67924001": brandColours.green['500'],
    "359814004": brandColours.orange['500'],
    "111864006": brandColours.grey['500'],
    "417702007": brandColours.red['500'],
    np001: brandColours.yellow['500'],
    "63650001": brandColours.blue['600'],
    "58750007": brandColours.teal['600'],
}

export const diseaseDimColours: Colours = {
    "19065005": brandColours.blue['100'],
    "58868000": brandColours.teal['100'],
    "716585008": brandColours.green['100'],
    "840539006": brandColours.orange['100'],
    "398447004": brandColours.grey['100'],
    "868192004": brandColours.red['100'],
    "36188001": brandColours.yellow['100'],
    "302231008": brandColours.blue['200'],
    "186435004": brandColours.teal['200'],
    "37109004": brandColours.green['200'],
    "77503002": brandColours.orange['200'],
    "45901000087102": brandColours.grey['200'],
    "788903009": brandColours.red['200'],
    "3928002": brandColours.yellow['200'],
    "762725007": brandColours.blue['300'],
    "414093008": brandColours.teal['300'],
    "417093003": brandColours.green['300'],
    "38362002": brandColours.orange['300'],
    "16541001": brandColours.grey['300'],
    "359761005-120639003": brandColours.red['300'],
    "359761005-716864001": brandColours.yellow['300'],
    "43489008": brandColours.blue['400'],
    "442438000-01": brandColours.teal['400'],
    "1149091008": brandColours.green['400'],
    "442438000-02": brandColours.orange['400'],
    "713083002": brandColours.grey['400'],
    "H6": brandColours.red['400'],
    "450715004": brandColours.yellow['400'],
    "H10": brandColours.blue['500'],
    "H1N1": brandColours.teal['500'],
    "H2N2": brandColours.green['500'],
    "H3N2": brandColours.orange['500'],
    "H3N8": brandColours.grey['500'],
    "H5N8": brandColours.red['500'],
    "H5N1": brandColours.yellow['500'],
    "H5N6": brandColours.blue['600'],
    "H6N6": brandColours.teal['600'],
    "H7N7": brandColours.green['600'],
    "H7N3": brandColours.orange['600'],
    "H7N2": brandColours.grey['600'],
    "H7N9": brandColours.red['600'],
    "H10N3": brandColours.yellow['600'],
    "H10N7": brandColours.blue['700'],
    "H10N8": brandColours.teal['700'],
    "H10N5": brandColours.green['700'],
    "406597005": brandColours.orange['700'],
    "773582002": brandColours.grey['700'],
    "402917003": brandColours.red['700'],
    "722401001": brandColours.yellow['700'],
    "111852003": brandColours.blue['800'],
    "67924001": brandColours.teal['800'],
    "359814004": brandColours.green['800'],
    "111864006": brandColours.orange['800'],
    "417702007": brandColours.grey['800'],
    np001: brandColours.red['800'],
    "63650001": brandColours.yellow['800'],
    "58750007": brandColours.blue['DEFAULT'],
}

export const regionColours: Colours = {
    '1': brandColours.blue['400'],
    '2': brandColours.teal['400'],
    '5': brandColours.orange['400'],
    '99999': brandColours.red['400'],
    '9999': brandColours.green['400'],
    '999999': brandColours.yellow['400'],
    '9999999': brandColours.grey['400'],
    '-99': brandColours.blue['DEFAULT'],
}

export const mpoxResearchPriorityColours: Colours = {
    '14': brandColours.blue['400'],
    '15': brandColours.teal['500'],
    '16': brandColours.green['500'],
    '17': brandColours.orange['500'],
    '18': brandColours.grey['400'],
    '19': brandColours.red['500'],
    '20': brandColours.yellow['600'],
    '21': brandColours.blue['700'],
    '22': brandColours.teal['700'],
    '23': brandColours.green['700'],
}

export const priorityStatementsRegionalFieldsColours: Colours = {
    '14a': brandColours.blue['400'],
    '14b': brandColours.teal['500'],
    '14c': brandColours.green['500'],
    '15a': brandColours.orange['500'],
    '16a': brandColours.grey['400'],
    '16b': brandColours.red['500'],
    '16c': brandColours.blue['400'],
    '16d': brandColours.teal['500'],
    '16e': brandColours.green['500'],
    '17a': brandColours.blue['400'],
    '17b': brandColours.teal['500'],
    '17c': brandColours.green['500'],
    '17d': brandColours.orange['500'],
    '18a': brandColours.blue['400'],
    '19a': brandColours.teal['500'],
    '20a': brandColours.green['500'],
    '20b': brandColours.orange['500'],
    '21a': brandColours.grey['400'],
    '21b': brandColours.blue['400'],
    '21c': brandColours.teal['500'],
    '22a': brandColours.green['500'],
    '23a': brandColours.orange['500'],
    '23b': brandColours.blue['400'],
}

export const priorityStatementsRegionalFieldsDimColours: Colours = {
    '14a': brandColours.blue['300'],
    '14b': brandColours.teal['400'],
    '14c': brandColours.green['400'],
    '15a': brandColours.orange['400'],
    '16a': brandColours.grey['300'],
    '16b': brandColours.red['400'],
    '16c': brandColours.blue['300'],
    '16d': brandColours.teal['400'],
    '16e': brandColours.green['400'],
    '17a': brandColours.blue['300'],
    '17b': brandColours.teal['400'],
    '17c': brandColours.green['400'],
    '17d': brandColours.orange['400'],
    '18a': brandColours.blue['300'],
    '19a': brandColours.teal['400'],
    '20a': brandColours.green['400'],
    '20b': brandColours.orange['400'],
    '21a': brandColours.grey['300'],
    '21b': brandColours.blue['300'],
    '21c': brandColours.teal['400'],
    '22a': brandColours.green['400'],
    '23a': brandColours.orange['400'],
    '23b': brandColours.blue['300'],
}

// Keyed by the rendered row label, so these must track clinicalTrialPhaseLabels:
// a key that drifts resolves to undefined and Recharts paints the bar black.
export const clinicalTrialPhaseColours: Colours = {
    [clinicalTrialPhaseLabels.preClinical]: brandColours.blue['400'],
    [clinicalTrialPhaseLabels.phase1]: brandColours.green['500'],
    [clinicalTrialPhaseLabels.phase2]: brandColours.orange['500'],
    [clinicalTrialPhaseLabels.phase3]: brandColours.grey['400'],
    [clinicalTrialPhaseLabels.phase4]: brandColours.red['500'],
    [clinicalTrialPhaseLabels.unspecified]: brandColours.teal['900'],
}

export const clinicalTrialPhaseDimColours: Colours = {
    [clinicalTrialPhaseLabels.preClinical]: brandColours.blue['300'],
    [clinicalTrialPhaseLabels.phase1]: brandColours.green['400'],
    [clinicalTrialPhaseLabels.phase2]: brandColours.orange['400'],
    [clinicalTrialPhaseLabels.phase3]: brandColours.grey['300'],
    [clinicalTrialPhaseLabels.phase4]: brandColours.red['400'],
    [clinicalTrialPhaseLabels.unspecified]: brandColours.teal['800'],
}


export const researchAreaByClinicalTrialPhaseColours = {
    'Clinical characterisation and management': brandColours.green['400'],
    'Therapeutics': brandColours.orange['400'],
    'Diagnostics': brandColours.grey['300'],
    'Vaccines': brandColours.red['400'],
}

export const categoryColours = {
    'Therapeutics research, development and implementation': brandColours.red['500'],
    'Vaccines research, development and implementation': brandColours.yellow['600'],
    'Clinical trials for disease management': brandColours.green['500'],
    'Diagnostics': brandColours.orange['500'],
}    

export const marburgResearchPriorityColours: Colours = {
    '1': brandColours.blue['400'],
    '2': brandColours.teal['500'],
    '3': brandColours.green['500'],
    '4': brandColours.orange['500'],
    '5': brandColours.grey['400'],
    '6': brandColours.red['500'],
    '7': brandColours.yellow['600'],
    '8': brandColours.blue['700'],
    '9': brandColours.teal['700'],
    '10': brandColours.green['700'],
}

export const marburgResearchPriorityDimColours: Colours = {
    '1': brandColours.blue['300'],
    '2': brandColours.teal['400'],
    '3': brandColours.green['400'],
    '4': brandColours.orange['400'],
    '5': brandColours.grey['300'],
    '6': brandColours.red['400'],
    '7': brandColours.yellow['400'],
    '8': brandColours.blue['600'],
    '9': brandColours.teal['600'],
    '10': brandColours.green['600'],
}


export const priorityStatementsWhoImmediateColours: Colours = {
    '1': brandColours.blue['400'],
    '2': brandColours.teal['500'],
    '3': brandColours.green['500'],
    '4': brandColours.orange['500'],
    '5': brandColours.grey['400'],
    '6': brandColours.red['500'],
    '7': brandColours.blue['400'],
    '8': brandColours.teal['500'],
    '9': brandColours.green['500'],
    '10': brandColours.blue['400'],
}

export const priorityStatementsWhoImmediateDimColours: Colours = {
    '1': brandColours.blue['300'],
    '2': brandColours.teal['400'],
    '3': brandColours.green['400'],
    '4': brandColours.orange['400'],
    '5': brandColours.grey['300'],
    '6': brandColours.red['400'],
    '7': brandColours.blue['300'],
    '8': brandColours.teal['400'],
    '9': brandColours.green['400'],
    '10': brandColours.blue['300'],
}

export const rrnaDiseaseColours = {
    "Rift Valley fever": brandColours.teal['700'],
    "Mpox": brandColours.grey['700'],
    "Nipah virus": brandColours.blue['700'],
    "Hendra virus": brandColours.green['700'],
    "Langya virus": brandColours.orange['700'],
    // Legacy mappings
    "Rift Valley Fever": brandColours.teal['700'],
    "Mpox Clade I": brandColours.grey['700']
}

export const rrnaDiseaseTotalCaseColours = {
    "Rift Valley fever": {
        "totalParticipantsAndCases": brandColours.teal['500'],
        "confirmedProbableCases": brandColours.teal['700']
    },
    "Mpox": {
        "totalParticipantsAndCases": brandColours.grey['500'],
        "confirmedProbableCases": brandColours.grey['700']
    },
    "Nipah virus": {
        "totalParticipantsAndCases": brandColours.blue['500'],
        "confirmedProbableCases": brandColours.blue['700']
    },
    "Hendra virus": {
        "totalParticipantsAndCases": brandColours.green['500'],
        "confirmedProbableCases": brandColours.green['700']
    },
    "Langya virus": {
        "totalParticipantsAndCases": brandColours.orange['500'],
        "confirmedProbableCases": brandColours.orange['700']
    },
    // Legacy mappings
    "Rift Valley Fever": {
        "totalParticipantsAndCases": brandColours.teal['500'],
        "confirmedProbableCases": brandColours.teal['700']
    },
    "Mpox Clade I": {
        "totalParticipantsAndCases": brandColours.grey['500'],
        "confirmedProbableCases": brandColours.grey['700']
    }
}

export const rrnaResearchDomainColours = {
    "Clinical characteristics, epidemiology": brandColours.blue['400'],
    "Immune response, seroprevalence": brandColours.teal['500'],
    "Transmission (human-to-human)": brandColours.green['500'],
    "Risk Factors for infection, severe disease": brandColours.orange['500'],
    "Vaccine and therapeutic prophylaxis": brandColours.grey['400'],
    "Diagnostic methods": brandColours.red['500'],
    "Therapeutics": brandColours.yellow['600'],
    "Supportive care": brandColours.blue['700'],
    "Social and behavioural factors": brandColours.teal['700'],
}

/*
   Study designs, keyed by the exact REDCap choice labels. Order is defined by
   RRNA_STUDY_DESIGN_ORDER in app/helpers/rrnaConstants.ts.
*/
export const rrnaStudyDesignColours = {
    "Randomized controlled trial": brandColours.blue['400'],
    "Non-randomized interventional studies": brandColours.teal['500'],
    "Uncontrolled interventional studies": brandColours.green['500'],
    "Cohort": brandColours.orange['500'],
    "Case-control": brandColours.grey['400'],
    "Cross-sectional": brandColours.red['500'],
    "Opinion pieces with primary data": brandColours.yellow['600'],
    "Case report/Case series": brandColours.blue['700'],
    "Other": brandColours.grey['300'],
}

export const rrnaAgeGroupColours = {
    "Adults": brandColours.blue['400'],
    "Children": brandColours.green['500'],
    "Pregnant women": brandColours.teal['500'],
    "Not reported": brandColours.grey['500'],
}

export const rrnaRegionColours: Colours = {
    'Africa': brandColours.blue['400'],
    'Eastern Mediterranean': brandColours.teal['400'],
    'Americas': brandColours.orange['400'],
    'Europe': brandColours.red['400'],
    'South-East Asia': brandColours.green['400'],
    'Western Pacific': brandColours.yellow['500'],
}

export const hundredDaysMissionResearchAreaDimColours: Colours = {
    '1': brandColours.blue['200'],
    '2': brandColours.teal['200'],
    '3': brandColours.green['200'],
    '4': brandColours.orange['200'],
}

export const hundredDaysMissionResearchAreaBrightColours: Colours = {
    '1': brandColours.blue['400'],
    '2': brandColours.teal['400'],
    '3': brandColours.green['400'],
    '4': brandColours.orange['400'],
}

export const hundredDayMissionStudyPopulationColours: Record<string, Colours> = {
    "Age Groups": {
        "Unspecified": brandColours.blue['400'],
        "Adults (18 and older)": brandColours.teal['400'],
        "Children (1 year to 12 years)": brandColours.green['400'],
        "Older adults (65 and older)": brandColours.orange['400'],
        "Not Applicable": brandColours.grey['400'],
        "Newborns (birth to 1 month)": brandColours.red['400'],
        "Infants (1 month to 1 year)": brandColours.yellow['400'],
        "Adolescent (13 years to 17 years)": brandColours.blue['600']
    },
    "Vulnerable Populations": {
        "Unspecified": brandColours.blue['400'],
        "Other": brandColours.teal['400'],
        "Pregnant women": brandColours.green['400'],
        "Individuals with multimorbidity": brandColours.orange['400'],
        "Not applicable": brandColours.grey['400'],
        "Minority communities unspecified": brandColours.red['400'],
        "Women": brandColours.yellow['400'],
        "Drug users": brandColours.blue['600'],
        "Vulnerable populations unspecified": brandColours.teal['600'],
        "Sex workers": brandColours.green['600'],
        "Indigenous People": brandColours.orange['600'],
        "Disabled persons": brandColours.grey['400'],
        "Internally Displaced and Migrants": brandColours.red['600'],
        "Sexual and gender minorities": brandColours.yellow['600'],
        "Prisoners": brandColours.blue['800'],
        "Smokers": brandColours.teal['800'],
    },
    "Rurality": {
        "Unspecified": brandColours.blue['400'],
        "Urban Population/Setting": brandColours.teal['400'],
        "Not applicable": brandColours.green['400'],
        "Rural Population/Setting": brandColours.orange['400'],
        "Suburban Population/Setting": brandColours.grey['400'],
        "Other": brandColours.red['400'],   
    },
    "Occupational Groups": {
        "Unspecified": brandColours.blue['400'],
        "Not applicable": brandColours.teal['400'],
        "Health Personnel": brandColours.green['400'],
        "Hospital personnel": brandColours.orange['400'],
        "Physicians": brandColours.grey['400'],
        "Nurses and Nursing Staff": brandColours.red['400'],   
        "Other": brandColours.yellow['400'],
        "Caregivers": brandColours.blue['600'],
        "Emergency Responders": brandColours.teal['600'],
        "Social Workers": brandColours.green['600'],
        "Dentists and dental staff": brandColours.orange['600'],
        "Farmers": brandColours.grey['400'],
        "Military Personnel": brandColours.red['600'],
        "Volunteers": brandColours.yellow['600'],
        "Veterinarians": brandColours.blue['800'],
    },
    "Ethnicity": {
        "Unspecified": brandColours.blue['400'],
        "Not applicable": brandColours.teal['400'],
        "Black": brandColours.green['400'],
        "Other": brandColours.orange['400'],
        "Asian": brandColours.grey['400'],
        "White": brandColours.red['400'],   
        "Mixed": brandColours.yellow['400'],
    }
}

export const hundredDaysMissionImplementationColours: Colours = {
    "Manufacturing and logistics": brandColours.blue['300'],
    "Health systems research": brandColours.teal['400'],
    "Costs of products": brandColours.green['400'],
    "Product acceptance": brandColours.orange['400'],
    "Equitable allocation": brandColours.grey['400']
}

export const hundredDaysMissionClinicalTrialColours: Colours = {
    "2": brandColours.blue['400'],
    "3": brandColours.teal['500'],
    "4": brandColours.green['500'],
    "5": brandColours.orange['500'],
    "-99": brandColours.grey['400'],
}
export const hundredDaysMissionClinicalTrialDimColours: Colours = {
    "2": brandColours.blue['200'],
    "3": brandColours.teal['300'],
    "4": brandColours.green['300'],
    "5": brandColours.orange['300'],
    "-99": brandColours.grey['300'],
}

export const pandemicIntelligenceThemeColours: Colours = {
    '1': brandColours.blue['400'],
    '2': brandColours.teal['500'],
    '3': brandColours.green['500'],
    '4': brandColours.orange['500'],
    '5': brandColours.grey['400'],
    '6': brandColours.red['500'],
    '7': brandColours.yellow['600'],
    '8': brandColours.blue['700'],
    '9': brandColours.teal['700'],  
}

export const pandemicIntelligenceThemeDimColours: Colours = {
    '1': brandColours.blue['300'],
    '2': brandColours.teal['400'],
    '3': brandColours.green['400'],
    '4': brandColours.orange['400'],
    '5': brandColours.grey['300'],
    '6': brandColours.red['400'],
    '7': brandColours.yellow['400'],
    '8': brandColours.blue['600'],
    '9': brandColours.teal['600'],
}

// Ebola sub-priority values are `priority.sub`, and each row takes its broad priority's
// colour. The sub-priority counts mirror the ebola_priority_N_simplified dictionary fields.
const ebolaSubPriorityCounts: { [priority: string]: number } = {
    '1': 4, '2': 1, '3': 2, '4': 2, '5': 1, '6': 4, '7': 2, '8': 4, '9': 2, '10': 2,
}

const colourEbolaSubPriorities = (priorityColours: Colours): Colours => Object.fromEntries(
    Object.entries(ebolaSubPriorityCounts).flatMap(([priority, count]) =>
        Array.from({ length: count }, (_, index) => [`${priority}.${index + 1}`, priorityColours[priority]]),
    ),
)

// Scope pill borders/10% tints (behind gray-900 text) and accordion stripes; as text colours on white they fail WCAG AA.
// The Marburg palette, but priority 4's orange read as the "BVD research" scope colour
const ebolaResearchPriorityColours: Colours = { ...marburgResearchPriorityColours, '4': brandColours.grey['700'] }
const ebolaResearchPriorityDimColours: Colours = { ...marburgResearchPriorityDimColours, '4': brandColours.grey['600'] }

export const ebolaScopeColours = {
    bvd: brandColours.orange['500'],
    all: brandColours.green['500'],
}

export const coloursByField = {
    ResearchCat: {
        bright: researchCategoryColours,
        dim: researchCategoryDimColours,
    },
    ResearchSubcat: {
        bright: researchSubCategoryColours,
        dim: researchSubCategoryDimColours,
    },
    GlobalMpoxResearchSubPriorities: {
        bright: priorityStatementsRegionalFieldsColours,
        dim: priorityStatementsRegionalFieldsDimColours,
    },
    WHOMpoxResearchSubPriorities: {
        bright: priorityStatementsWhoImmediateColours,
        dim: priorityStatementsWhoImmediateDimColours,
    },
    ClinicalTrialPhase: {
        bright: clinicalTrialPhaseColours,
        dim: clinicalTrialPhaseDimColours,
    },
    MarburgCORCResearchPriorities: {
        bright: marburgResearchPriorityColours,
        dim: marburgResearchPriorityDimColours,
    },
    MarburgCORCResearchSubPriorities: {
        bright: marburgResearchPriorityColours,
        dim: marburgResearchPriorityDimColours,
    },
    // Broad priority header rows and their sub-priority rows share one BarList
    EbolaResearchPriorities: {
        bright: { ...ebolaResearchPriorityColours, ...colourEbolaSubPriorities(ebolaResearchPriorityColours) },
        dim: { ...ebolaResearchPriorityDimColours, ...colourEbolaSubPriorities(ebolaResearchPriorityDimColours) },
    },
    hundredDaysMissionClinicalTrial: {
        bright: hundredDaysMissionClinicalTrialColours,
        dim: hundredDaysMissionClinicalTrialDimColours
    }
}

export const generateRandomColor = () => {
    const parts = '0123456789ABCDEF'
    
    let color = '#'

    for (let i = 0; i < 6; i++) {
      color += parts[Math.floor(Math.random() * 16)]
    }

    return color
}