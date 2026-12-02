/**
 * CSV column -> our field name mapping for the Clinical Research Registrations
 * (ICTRP) dataset.
 *
 * Sources of truth, in order of precedence:
 *   1. The actual columns in the work-in-progress CSV (./docs/Clinical Trials-…csv)
 *   2. The "Clinical Trials (ICTRP) - Technical Specification" PDF (./docs)
 *
 * Where the Technical Spec's variable names drift from the real CSV columns, the
 * CSV wins and the drift is noted inline (mainly the diagnostics fields).
 *
 * Checkbox (`field___code`) columns are detected automatically by the presence of
 * `___`; only their *base* name needs an entry here to be renamed and kept. The
 * per-family pathogen/disease/strain checkbox columns are intentionally NOT mapped
 * here — they are aggregated into Pathogens/Diseases/Strains via
 * DatasetConfig.multiValueFieldPrefixes, exactly as for grants.
 */
export const clinicalTrialsKeyMapping: { [key: string]: string } = {
    // ---- Identity & registration ------------------------------------------------
    pactid: 'TrialID',
    trial_number: 'TrialNumber',
    trial_title: 'TrialTitle',
    trial_title_public: 'TrialTitlePublic',
    trial_title_scientific: 'TrialTitleScientific',
    register: 'Register',
    registration_year: 'RegistrationYear',
    enrolment_start_year: 'EnrolmentStartYear',
    source_link: 'SourceLink',
    results_link: 'ResultsLink',
    sample_size: 'SampleSize',

    // ---- Linked / related trials (drives the "Exclude linked trials" toggle) -----
    // Spec §3.4 / §6.4: exclude records where related_trial_record = 1.
    related_trial_record: 'RelatedTrialRecord',
    related_trial_identifier: 'RelatedTrialIdentifier',
    linked_list: 'LinkedList',
    sec_trial_number: 'SecTrialNumber',

    // ---- Study design / status --------------------------------------------------
    design_type: 'StudyType',
    ethics_status: 'EthicsStatus',
    recruitment_status: 'RecruitmentStatus',

    // ---- Research location / institution ---------------------------------------
    research_institution_name: 'ResearchInstitutionName',
    research_institution_country_iso_name: 'ResearchInstitutionCountryName',
    research_location_country_iso_name: 'ResearchLocationCountryName',
    research_location_country_iso_name_all: 'ResearchLocationCountryNameAll',
    // ISO-code columns are exploded to arrays via commaSeparatedFields and reuse
    // the grants country/region select-options (Technical Spec §6.2).
    research_institution_country_iso: 'ResearchInstitutionCountry',
    research_location_country_iso: 'ResearchLocationCountry',

    // ---- Research categories ----------------------------------------------------
    // Carried to identify diagnostics research (category 13 in either slot) and
    // its development stage (13a-13e) for Viz 3; not charted or filterable here.
    main_research_priority_area_number_new: 'ResearchCat',
    main_research_sub_priority_number_new: 'ResearchSubcat',
    secondary_research_priority_area_number_new: 'SecondaryResearchCat',
    secondary_research_sub_priority_number_new: 'SecondaryResearchSubcat',

    // ---- Outbreaks, Ebola priorities and BVD (same mappings as awards) ----------
    // research_and_policy_roadmaps itself is not kept: roadmap 27 gates the Ebola
    // priorities in prepareTrials, as it does for awards.
    outbreak_id: 'OutbreakIds',
    ebola_priorities: 'EbolaResearchPriorities',
    ebola_priority_simplified: 'EbolaResearchSubPriorities',
    bvd_research_award: 'BvdResearchAward',
    ebola_bvd_priorities: 'EbolaBvdPriorities',

    // ---- Diagnostics detail free text (shown beside each group's "other") -------
    other_diagnostics_d1_sub: 'OtherDiagnosticsD1Sub',
    other_diagnostics_d2_sub: 'OtherDiagnosticsD2Sub',
    other_diagnostics_d3_sub: 'OtherDiagnosticsD3Sub',

    // ---- Checkbox bases to keep (renamed; values become arrays of codes) -------
    families: 'Families',
    main_intervention: 'MainIntervention',
    secondary_intervention: 'SecondaryIntervention',
    research_location_region: 'ResearchLocationRegion',
    research_location_region_all: 'ResearchLocationRegionAll',
    research_institution_region: 'ResearchInstitutionRegion',
    outcomes: 'Outcomes',
    phase: 'Phase',
    study_subject: 'StudySubject',
    age_groups: 'AgeGroups',
    vulnerable_population: 'VulnerablePopulations',
    occupational_groups: 'OccupationalGroups',
    gender: 'Gender',
    diagnostics_theme_category: 'DiagnosticsThemeCategory', // ___d1 .. ___d3
    diagnostics_d1_sub: 'DiagnosticsD1Sub', // technology class
    diagnostics_d2_sub: 'DiagnosticsD2Sub', // use setting
    diagnostics_d3_sub: 'DiagnosticsD3Sub', // surveillance and monitoring
}

export default clinicalTrialsKeyMapping
