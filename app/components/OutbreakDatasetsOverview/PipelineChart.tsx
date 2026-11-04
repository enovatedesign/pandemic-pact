'use client'

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts'

import TooltipContent from '../TooltipContent'
import { brandColours } from '../../helpers/colours'
import { rechartBaseTooltipProps } from '../../helpers/tooltip'
import { dollarValueFormatter } from '../../helpers/value-formatters'
import { PipelineStageRow } from '../../helpers/outbreak-pipeline'

const grantsColour = brandColours.blue['700']
const trialsColour = brandColours.teal['500']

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
        // `relative` confines the no-data overlay to the chart, clear of the tabs.
        <div className="w-full relative">
            <div className={noData ? 'w-full blur-md' : 'w-full'}>
                <div style={{ width: '100%', height: 420 }}>
                    <ResponsiveContainer>
                        <BarChart
                            data={rows}
                            margin={{ top: 8, right: 16, bottom: 8, left: 24 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis
                                dataKey="stage"
                                tick={{ fontSize: 12 }}
                                height={48}
                                label={{
                                    value: xAxisLabel,
                                    position: 'insideBottom',
                                    offset: 0,
                                    style: { textAnchor: 'middle' },
                                }}
                            />
                            <YAxis
                                allowDecimals={false}
                                label={{
                                    value: 'Number of grants / registrations',
                                    position: 'left',
                                    angle: -90,
                                    style: { textAnchor: 'middle' },
                                    offset: 10,
                                }}
                            />
                            {!noData && (
                                <Tooltip
                                    content={tooltipContent}
                                    cursor={{ fill: 'transparent' }}
                                    {...rechartBaseTooltipProps}
                                />
                            )}
                            <Legend wrapperStyle={{ paddingTop: 16 }} />
                            <Bar dataKey="grants" name="Grants" fill={grantsColour} />
                            <Bar dataKey="trials" name="Clinical trial registrations" fill={trialsColour} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {noData && (
                <div className="w-full h-full absolute inset-0 z-20 flex items-center justify-center">
                    <p className="bg-white px-4 py-3 rounded-md border border-brand-grey-600 text-brand-grey-600">
                        No grants or clinical trial registrations for this countermeasure.
                    </p>
                </div>
            )}
        </div>
    )
}
