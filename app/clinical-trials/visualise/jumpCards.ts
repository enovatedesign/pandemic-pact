import { JumpCardItem } from '../../visualise/components/types'
import { EBOLA_BVD_OUTBREAK_ID } from '../../helpers/outbreaks'

/**
 * Jump-card / scroll-bar items for the clinical-trials visualisations. The `url`
 * anchors match the `id` set on each VisualisationCard down the page.
 */
export const clinicalTrialsJumpCards = (outbreak = false, outbreakId?: string): JumpCardItem[] => [
    {
        title: 'Geographical distribution',
        summary:
            'Charts showing the research location of clinical research and locations of leading institutions. Charts can be visualised at the level of the WHO regions or individual countries.',
        url: '#ct-geographic-distribution',
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-radar-chart.svg`,
            altText: 'Illustration representing geographical distribution',
            width: 480,
            height: 480,
        },
    },
    {
        title: 'Disease',
        summary:
            'We bring together clinical research registration information on diseases caused by all high PHEIC risk pathogens on the current WHO Priority Pathogens list.',
        url: '#ct-annual-registrations-by-disease',
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-bar-chart.svg`,
            altText: 'Illustration of a bar chart',
            width: 480,
            height: 480,
        },
    },
    {
        title: 'Clinical trials',
        summary:
            'Explore how the clinical trial registrations are allocated across various trial phases and diseases to assess maturity of the pipeline.',
        url: '#ct-phase-development-stage',
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-pie-chart.svg`,
            altText: 'Illustration of a pie chart',
            width: 480,
            height: 480,
        },
    },
    {
        title: 'Interventions',
        summary:
            'Charts showing the distribution of clinical trial registrations across intervention categories, pathogen families and pathogens.',
        url: '#ct-intervention-by-pathogen-family',
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-category-chart.svg`,
            altText: 'Illustration of a horizontal bar chart',
            width: 480,
            height: 480,
        },
    },
    ...(outbreakId === EBOLA_BVD_OUTBREAK_ID
        ? [
            {
                title: 'Research & Policy Roadmaps',
                summary:
                    'Alignment of Ebola clinical research registrations to outbreak specific research priorities.',
                url: '#ct-ebola-research-priorities',
                image: {
                    url: '/images/visualisation-cards/outbreak-road-maps.svg',
                    altText: 'Illustration of a road with central road markings going into the distance',
                    width: 300,
                    height: 300,
                },
            },
        ]
        : []),
]
