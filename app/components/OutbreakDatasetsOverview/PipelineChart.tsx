'use client'

import { Bar } from 'recharts'

import PhaseBarChart from '../PhaseBarChart'
import TooltipContent from '../TooltipContent'
import { brandColours } from '../../helpers/colours'
import { dollarValueFormatter } from '../../helpers/value-formatters'
import { PipelineStageRow } from '../../helpers/outbreak-pipeline'

const grantsColour = brandColours.blue['700']
// Teal 600 is the lightest brand teal with 3:1 contrast against the white chart background.
const trialsColour = brandColours.teal['600']

interface Props {
    rows: PipelineStageRow[]
    xAxisLabel: string
}

export default function PipelineChart({ rows, xAxisLabel }: Props) {
    const noData = rows.every(row => row.grants === 0 && row.trials === 0)

    const tooltipContent = (props: any) => {
        if (!props.active || !props.payload?.length) return null

        const row: PipelineStageRow = props.payload[0].payload

        return (
            <TooltipContent
                title={row.stage}
                items={[
                    { label: 'Grants', value: row.grants.toLocaleString(), colour: grantsColour },
                    { label: 'Known financial commitments', value: dollarValueFormatter(row.grantsUsd) },
                    { label: 'Clinical trial registrations', value: row.trials.toLocaleString(), colour: trialsColour },
                ]}
            />
        )
    }

    return (
        <PhaseBarChart
            data={rows}
            xAxisLabel={xAxisLabel}
            yAxisLabel="Number of grants / registrations"
            tooltipContent={tooltipContent}
            noData={noData}
            noDataOverlay={
                <div className="w-full h-full absolute inset-0 z-20 flex items-center justify-center">
                    <p className="bg-white px-4 py-3 rounded-md border border-brand-grey-600 text-brand-grey-600">
                        No grants or clinical trial registrations for this countermeasure.
                    </p>
                </div>
            }
        >
            <Bar dataKey="grants" name="Grants" fill={grantsColour} />
            <Bar dataKey="trials" name="Clinical trial registrations" fill={trialsColour} />
        </PhaseBarChart>
    )
}
