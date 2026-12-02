import { VisualisationCardDataProps } from "./types"

export const visualisationCardData = (outbreak: boolean = false, disease: string = ''): VisualisationCardDataProps[] => [
    {
        title: "Disease",
        summary: {
            "mpox": `We bring together research funding information on ${disease}.`,
            "H5N1": `We bring together research funding information on H5N1.`,
            "Marburg virus disease": `We bring together research funding information on ${disease}.`,
            "Ebola": `We bring together research funding information on ${disease}.`,
            "default": 'We bring together research funding information on diseases caused by all high PHEIC risk pathogens on the current WHO Priority Pathogens list.'
        },
        url: {
            "mpox": '#disease',
            "H5N1": '#disease',
            "Marburg virus disease": '#disease',
            "Ebola": '#disease',
            "default": '#disease',
        },
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-bar-chart.svg`,
            altText: 'Illustration of a bar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        },
        showChevron: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        }
    },
    {
        title: 'Research Categories',
        summary: {
            "mpox": `Charts showing ${disease} awards assigned to thirteen research categories with respective subcategories.`,
            "H5N1": `Charts showing H5N1 awards assigned to thirteen research categories with respective subcategories.`,
            "Marburg virus disease": `Charts showing ${disease} awards assigned to thirteen research categories with respective subcategories.`,
            "Ebola": `Charts showing ${disease} awards assigned to thirteen research categories with respective subcategories.`,
            "default": 'Charts showing the awards assigned to thirteen research categories with respective subcategories to enable our users to compare and contrast the volume and value of awards going into different areas of research.'
        },
        url: {
            "mpox": '#research-categories-policy-roadmaps',
            "H5N1": '#research-categories',
            "Marburg virus disease": '#research-categories',
            "Ebola": '#research-categories',
            "default": '#research-categories',
        },
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-category-chart.svg`,
            altText: 'Illustration of a horizontal bar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        },
        showChevron: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        }
    },
    {
        title: 'Clinical Research',
        summary: {
            "mpox": 'Explore how clinical research funding is allocated across various trial phases and diseases to support clinical trial activities.',
            "H5N1": 'Explore how clinical research funding is allocated across various trial phases and diseases to support clinical trial activities.',
            "Marburg virus disease": 'Explore how clinical research funding is allocated across various trial phases and diseases to support clinical trial activities.',
            "Ebola": 'Explore how clinical research funding is allocated across various trial phases and diseases to support clinical trial activities.',
            "default": 'Explore how clinical research funding is allocated across various trial phases and diseases to support clinical trial activities.'
        },
        url: {
            "mpox": '#clinical-trials',
            "H5N1": '#clinical-trials',
            "Marburg virus disease": '#clinical-trials',
            "Ebola": '#clinical-trials',
            "default": '#clinical-trials',
        },
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-pie-chart.svg`,
            altText: 'Illustration of a pie chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        },
        showChevron: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        }
    },
    {
        title: 'Geographical Distribution',
        summary: {
            "mpox": `Charts showing the location of funding organisations and where funding flows to support ${disease} research activities.`,
            "H5N1": `Charts showing the location of funding organisations and where funding flows to support H5N1 research activities.`,
            "Marburg virus disease": `Charts showing the location of funding organisations and where funding flows to support ${disease} research activities.`,
            "Ebola": `Charts showing the location of funding organisations and where funding flows to support ${disease} research activities.`,
            "default": 'Charts showing the location of funding organisations and where the funding flows to support research activities. Charts can be visualised at the level of the WHO regions or individual countries.'
        },
        url: {
            "mpox": '#geographical-distribution',
            "H5N1": '#geographical-distribution',
            "Marburg virus disease": '#geographical-distribution',
            "Ebola": '#geographical-distribution',
            "default": '#geographical-distribution',
        },
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-radar-chart.svg`,
            altText: 'Illustration of a radar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        },
        showChevron: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        }
    },
    {
        title: 'Annual Trends',
        summary: {
            "mpox": `Charts for trends in research funding in ${disease} and associated research categories.`,
            "H5N1": `Charts for trends in research funding in H5N1 and associated research categories.`,
            "Marburg virus disease": `Charts for trends in research funding in ${disease} and associated research categories.`,
            "Ebola": `Charts for trends in research funding in ${disease} and associated research categories.`,
            "default": 'Charts for trends in research funding for selected diseases, research categories and other items by year starting from 2020, to align with the COVID-19 Pandemic.'
        },
        url: {
            "mpox": '#annual-trends',
            "H5N1": '#annual-trends',
            "Marburg virus disease": '#annual-trends',
            "Ebola": '#annual-trends',
            "default": '#annual-trends',
        },
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-line-chart.svg`,
            altText: 'Illustration of a line chart',
            width: 300,
            height: 300,
        },
        showCard: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        },
        showChevron: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        }
    },
    {
        title: 'Research & Policy Roadmaps',
        summary: {
            "mpox": `Alignment of ${disease} research funding data to outbreak specific research priorities.`,
            "H5N1": `Coming soon: Alignment of H5N1 research funding data to outbreak specific research priorities.`,
            "Marburg virus disease": `Alignment of ${disease} research funding data to outbreak specific research priorities.`,
            "Ebola": `Alignment of ${disease} research funding data to outbreak specific research priorities.`,
            "default": 'Alignment of research funding data to research agendas and policy roadmaps e.g 100 Days Mission, WHO Pandemic & Epidemic Intelligence priorities'
        },
        url: {
            "mpox": '#grants-by-who-mpox-roadmap',
            "H5N1": '#policy-roadmaps',
            "Marburg virus disease": '#marburg-research-policy-and-roadmaps',
            "Ebola": '#ebola-corc-priorities',
            "default": '/grants/visualise/policy-roadmaps',

        },
        image: {
            url: `/images/visualisation-cards/${outbreak ? 'outbreak' : 'vis'}-road-maps.svg`,
            altText: 'Illustration of a road with central road markings going into the distance',
            width: 300,
            height: 300,
        },
        showCard: {
            "mpox": true,
            "H5N1": true,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        },
        showChevron: {
            "mpox": true,
            "H5N1": false,
            "Marburg virus disease": true,
            "Ebola": true,
            "default": true
        }
    },
]

export const hundredDaysMissionJumpCardData: VisualisationCardDataProps[] = [
    {
        title: 'Research Awards',
        summary: {
            "default": 'Explore how funding is allocated across Clinical and Preclinical Research awards'
        },
        url: {
            "default": '#research-grants'
        },
        image: {
            url: `/images/visualisation-cards/vis-pie-chart.svg`,
            altText: 'Illustration of a bar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Pathogen',
        summary: {
            "default": 'Charts showing distribution of research awards by pathogen families and pathogens'
        },
        url: {
            "default": '#pathogen'
        },
        image: {
            url: `/images/visualisation-cards/vis-bar-chart.svg`,
            altText: '',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true,
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Clinical Trials',
        summary: {
            "default": 'Explore how funding is allocated across various Trial Phases'
        },
        url: {
            "default": '#clinical-trials'
        },
        image: {
            url: `/images/visualisation-cards/vis-category-chart.svg`,
            altText: 'Illustration of a bar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Study Populations',
        summary: {
            "default": 'Charts showing the distribution of Study Populations across Clinical Research Awards'
        },
        url: {
            "default": '#study-populations'
        },
        
        image: {
            url: `/images/visualisation-cards/vis-study-populations.svg`,
            altText: '',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Geographical Distribution',
        summary: {
            "default": 'Charts showing research locations and location of Capacity Strengthening Awards'
        },
        url: {
            "default": '#geographical-distribution'
        },
        image: {
            url: `/images/visualisation-cards/vis-radar-chart.svg`,
            altText: 'Illustration of a bar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Implementation & Access',
        summary: {
            "default": 'Charts showing research on implementation of clinical research and access to Vaccines, Therapeutics and Vaccines'
        },
        url: {
            "default": '#implementation-and-access'
        },
        image: {
            url: `/images/visualisation-cards/vis-implementation-and-access.svg`,
            altText: '',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Coordination & Collaboration',
        summary: {
            "default": 'Explore networks of funders and researchers of Clinical Research Awards'
        },
        url: {
            "default": '#coordination-and-collaboration'
        },
        image: {
            url: `/images/visualisation-cards/vis--chart.svg`,
            altText: '',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": false,
        },
        showChevron: {
            "default": false,
        },
    },
]

export const pandemicIntelligenceJumpCardData: VisualisationCardDataProps[] = [
    {
        title: 'Research themes',
        summary: {
            "default": 'Charts showing awards by WHO Pandemic and Epidemic Intelligence priority themes'
        },
        url: {
            "default": '#research-themes'
        },
        image: {
            url: `/images/visualisation-cards/vis-study-populations.svg`,
            altText: '',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Pathogen',
        summary: {
            "default": 'Explore awards by Pandemic and Epidemic Intelligence theme and pathogen family'
        },
        url: {
            "default": '#research-priority-themes-by-pathogen'
        },
        image: {
            url: `/images/visualisation-cards/vis-bar-chart.svg`,
            altText: 'Illustration of a bar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Geographical distribution',
        summary: {
            "default": 'Charts showing the location of funding organisations and where the funding flows to support research activities. Charts can be visualised at the level of WHO regions or individual countries.'
        },
        url: {
            "default": '#geographical-distribution'
        },
        image: {
            url: `/images/visualisation-cards/vis-radar-chart.svg`,
            altText: 'Illustration of a radar chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Funders',
        summary: {
            "default": 'Charts showing the funders of awards focusing on Pandemic and Epidemic Intelligence'
        },
        url: {
            "default": '#pandemic-epidemic-funders'
        },
        image: {
            url: `/images/visualisation-cards/vis-implementation-and-access.svg`,
            altText: '',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
    {
        title: 'Annual trends',
        summary: {
            "default": 'Charts for trends in research funding for awards focusing on Pandemic and Epidemic Intelligence priorities'
        },
        url: {
            "default": '#annual-trends-in-new-grants-by-theme'
        },
        image: {
            url: `/images/visualisation-cards/vis-line-chart.svg`,
            altText: 'Illustration of a line chart',
            width: 480,
            height: 480,
        },
        showCard: {
            "default": true
        },
        showChevron: {
            "default": true,
        },
    },
]