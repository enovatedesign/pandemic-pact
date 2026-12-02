'use client'

import { ReactNode } from 'react'
import {
    ResponsiveContainer,
    BarChart,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts'

import { rechartBaseTooltipProps } from '../helpers/tooltip'

interface Props {
    /** Rows keyed by `stage`, one per position on the phase / development-stage axis. */
    data: Record<string, any>[]
    xAxisLabel: string
    yAxisLabel: string
    tooltipContent: (props: any) => ReactNode
    /** Blurs the chart behind `noDataOverlay` and drops the tooltip and legend. */
    noData: boolean
    noDataOverlay: ReactNode
    /** The chart's `<Bar>` elements. */
    children: ReactNode
}

/** The vertical bar chart shell shared by the clinical trial phase / development-stage charts. */
export default function PhaseBarChart({
    data,
    xAxisLabel,
    yAxisLabel,
    tooltipContent,
    noData,
    noDataOverlay,
    children,
}: Props) {
    return (
        // `relative` confines the no-data overlay's `absolute inset-0` to the
        // chart. Without it the overlay resolves against the card wrapper and
        // covers the tab controls, making the tab impossible to switch away from.
        <div className="w-full relative">
            <div className={noData ? 'w-full blur-md' : 'w-full'}>
                <div style={{ width: '100%', height: 420 }}>
                    <ResponsiveContainer>
                        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 24 }}>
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
                                    value: yAxisLabel,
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
                            {!noData && <Legend wrapperStyle={{ paddingTop: 16 }} />}

                            {children}
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {noData && noDataOverlay}
        </div>
    )
}
