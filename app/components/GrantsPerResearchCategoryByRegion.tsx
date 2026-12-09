import { useState, useContext } from 'react'
import {
    Radar,
    RadarChart,
    PolarGrid,
    Tooltip,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from 'recharts'
import { rechartTooltipContentFunction } from './RechartTooltipContent'
import VisualisationCard from './VisualisationCard'
import RadiusAxisLabel from './RadiusAxisLabel'
import MultiSelect from './MultiSelect'
import ImageExportLegend from './ImageExportLegend'
import researchLocationRegionOptions from '../../public/data/select-options/ResearchLocationRegion.json'
import researchCatOptions from '../../public/data/select-options/ResearchCat.json'
import { filterRecords, GlobalFilterContext } from '../helpers/filters'
import {
    researchCategoryColours,
    allResearchCategoriesColour,
} from '../helpers/colours'
import { rechartBaseTooltipProps } from '../helpers/tooltip'
import NoDataText from './NoData/NoDataText'
import { grantsPerResearchCategoryByRegionFallback } from './NoData/visualisationFallbackData'

export default function GrantsPerResearchCategoryByRegion() {
    const {
        grants: globalGrants,
        completeDataset: dataset,
        filters: selectedFilters,
        datasetStatus = 'ready',
    } = useContext(GlobalFilterContext)

    const [selectedResearchCategories, setSelectedResearchCategories] = useState<string[]>([])

    const filteredDataset = filterRecords(dataset, {
        ...selectedFilters,
        ResearchCat: selectedResearchCategories,
    })

    const regionOptions = researchLocationRegionOptions
        .filter(regionOption => !['Unspecified'].includes(regionOption.label))
        .map(regionOption => ({
            ...regionOption,
            label:
                regionOption.label === 'International'
                    ? 'Multi-Regional'
                    : regionOption.label,
        }))

    let researchCategoryOptions: { value: string; label: string }[]

    const showingAllResearchCategories = selectedResearchCategories.length === 0

    if (showingAllResearchCategories) {
        researchCategoryOptions = [
            { value: 'All', label: 'All Research Categories' },
        ]
    } else {
        researchCategoryOptions = researchCatOptions.filter(
            researchCategoryOption =>
                selectedResearchCategories.includes(
                    researchCategoryOption.value,
                ),
        )
    }

    let chartData = regionOptions.map(function (regionOption) {
        const grantsInRegion = filteredDataset.filter((grant: any) =>
            grant.ResearchLocationRegion.includes(regionOption.value),
        )

        if (showingAllResearchCategories) {
            return {
                Region: regionOption.label,
                'All Research Categories': grantsInRegion.length,
            }
        }

        const totalGrantsPerResearchCategory = Object.fromEntries(
            researchCategoryOptions.map(({ label, value }: any) => [
                label,
                grantsInRegion.filter((grant: any) =>
                    grant.ResearchCat.includes(value),
                ).length,
            ]),
        )

        return {
            Region: regionOption.label,
            ...totalGrantsPerResearchCategory,
        }
    })

    // If all regions have zero grants, hide the entire visualisation card
    const allRegionsHaveZeroGrants = chartData.every(data => {
        return Object.values(data)
            .filter(value => typeof value === 'number')
            .every(dataPoint => dataPoint === 0)
    })

    // Not until the data is ready, so the filter row above the chart is already there.
    if (allRegionsHaveZeroGrants && datasetStatus === 'ready') chartData = grantsPerResearchCategoryByRegionFallback
    
    const responsiveContainerWrapperClasses = [
        'w-full',
        chartData === grantsPerResearchCategoryByRegionFallback && 'blur-md'
    ].filter(Boolean).join(' ')
    
    return (
        <VisualisationCard
            id="grant-per-research-category-by-region"
            title="Regional Distribution of Funding by Research Areas"
            subtitle="Each research category is shown in a different colour"
            footnote="Please note: Awards may fall under more than one research category, and funding amounts are included only when they have been published by the funder."
        >
            <div className="flex flex-col w-full">
                {chartData !== grantsPerResearchCategoryByRegionFallback && (
                    <div className="flex items-center justify-between ignore-in-image-export">
                        <MultiSelect
                            field="ResearchCat"
                            selectedOptions={selectedResearchCategories}
                            setSelectedOptions={setSelectedResearchCategories}
                            label="Research Categories"
                            className="max-w-xs ignore-in-image-export"
                        />

                        {filteredDataset.length < globalGrants.length && (
                            <p>Filtered Awards: {filteredDataset.length}</p>
                        )}
                    </div>
                )}
                
                <div className={responsiveContainerWrapperClasses}>
                    <ResponsiveContainer width="100%" height={500}>
                        <RadarChart
                            cx="50%"
                            cy="50%"
                            outerRadius="80%"
                            data={chartData}
                        >
                            <PolarGrid />

                            <PolarAngleAxis dataKey="Region" />

                            <PolarRadiusAxis
                                angle={90}
                                tick={props => <RadiusAxisLabel {...props} />}
                            />

                            {researchCategoryOptions.map(({ value, label }) => (
                                <Radar
                                    key={`${label} Radar`}
                                    name={label}
                                    dataKey={label}
                                    stroke={
                                        showingAllResearchCategories
                                            ? allResearchCategoriesColour
                                            : researchCategoryColours[value]
                                    }
                                    strokeWidth={2.5}
                                    fillOpacity={0}
                                />
                            ))}

                            {chartData !== grantsPerResearchCategoryByRegionFallback && (
                                <Tooltip
                                    content={rechartTooltipContentFunction}
                                    {...rechartBaseTooltipProps}
                                />
                            )}
                        </RadarChart>
                    </ResponsiveContainer>

                    <ImageExportLegend
                        categories={researchCategoryOptions.map(
                            ({ label }) => label,
                        )}
                        colours={
                            showingAllResearchCategories
                            ? [allResearchCategoriesColour]
                            : researchCategoryOptions.map(
                                ({ value }) =>
                                    researchCategoryColours[value],
                            )
                        }
                        />
                </div>
                
                {chartData === grantsPerResearchCategoryByRegionFallback && <NoDataText/>}
            </div>
        </VisualisationCard>
    )
}
