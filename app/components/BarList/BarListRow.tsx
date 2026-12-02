import { useContext, MouseEvent } from 'react'
import {
    BarChart as RechartBarChart,
    Bar,
    XAxis,
    YAxis,
    ResponsiveContainer,
    Rectangle,
    BarShapeProps,
} from 'recharts'

import { dollarValueFormatter } from '../../helpers/value-formatters'
import { TooltipContext, TooltipSeries, activePayloadFor } from '../../helpers/tooltip'
import { BarListContext } from '../../helpers/bar-list'
import TooltipContent from '../TooltipContent'

interface Props {
    dataIndex: number
}

// Recharts drops zero-width bars, and their `background` track with them, unless the
// bar has a custom shape. Rectangle itself draws nothing at zero width.
const barShapeKeepingBackground = (props: BarShapeProps) => <Rectangle {...props} />

export default function BarListRow({ dataIndex }: Props) {
    const { tooltipRef } = useContext(TooltipContext)

    const {
        data,
        brightColours,
        dimColours,
        maxTotalNumberOfGrants,
        maxAmountCommitted,
        isAnimationActive,
        countLabel,
    } = useContext(BarListContext)

    const datum = data[dataIndex]
    
    const colour = (colours: typeof brightColours) => colours[datum['Category Value']]

    const countSeries: TooltipSeries[] = [
        { dataKey: 'Awards With Known Financial Commitments', color: colour(brightColours) },
        { dataKey: 'Awards With Unspecified Financial Commitments', color: colour(dimColours) },
    ]
    const amountSeries: TooltipSeries[] = [
        { dataKey: 'Known Financial Commitments (USD)', color: colour(brightColours) },
    ]
    const countOnlySeries: TooltipSeries[] = [
        { dataKey: 'Total Awards', name: countLabel, color: colour(brightColours) },
    ]

    const onChartMouseEnterOrMove = (
        nextState: any,
        event: MouseEvent<SVGGraphicsElement>,
        series: TooltipSeries[],
    ) => {
        const activePayload = activePayloadFor(nextState, [datum], series)

        if (activePayload) {
            tooltipRef?.current?.open({
                position: {
                    x: event.clientX,
                    y: event.clientY,
                },
                content: <BarListRowTooltipContent nextState={{ activePayload }} />,
            })
        } else {
            onChartMouseLeave()
        }
    }

    const onChartMouseLeave = () => {
        tooltipRef?.current?.close()
    }
    
    if (countLabel) {
        return (
            <>
                <div className="col-span-3">
                    <ResponsiveContainer width="100%" height={20}>
                        <RechartBarChart
                            data={[datum]}
                            layout="vertical"
                            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                            onMouseEnter={(nextState, event) => onChartMouseEnterOrMove(nextState, event, countOnlySeries)}
                            onMouseMove={(nextState, event) => onChartMouseEnterOrMove(nextState, event, countOnlySeries)}
                            onMouseLeave={onChartMouseLeave}
                        >
                            <XAxis type="number" hide={true} domain={[0, maxTotalNumberOfGrants]} />

                            <YAxis type="category" dataKey={'Category Label'} axisLine={false} tickLine={false} hide={true} />

                            <Bar
                                isAnimationActive={isAnimationActive}
                                dataKey="Total Awards"
                                name={countLabel}
                                fill={brightColours[datum['Category Value']]}
                                background={{ fill: '#eee' }}
                                shape={barShapeKeepingBackground}
                            />
                        </RechartBarChart>
                    </ResponsiveContainer>
                </div>

                <div className="self-center pl-2 col-span-1 justify-self-end">
                    <p className="total-grants-number text-xs text-gray-600">{datum['Total Awards']}</p>
                </div>
            </>
        )
    }

    return (
        <>
            <div className="col-span-3 md:col-span-1">
                <ResponsiveContainer width="100%" height={20}>
                    <RechartBarChart
                        data={[datum]}
                        layout="vertical"
                        margin={{
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                        }}
                        onMouseEnter={(nextState, event) =>
                            onChartMouseEnterOrMove(nextState, event, countSeries)
                        }
                        onMouseMove={(nextState, event) =>
                            onChartMouseEnterOrMove(nextState, event, countSeries)
                        }
                        onMouseLeave={onChartMouseLeave}
                    >
                        <XAxis
                            type="number"
                            hide={true}
                            domain={[0, maxTotalNumberOfGrants]}
                        />

                        <YAxis
                            type="category"
                            dataKey={'Category Label'}
                            axisLine={false}
                            tickLine={false}
                            hide={true}
                        />

                        <Bar
                            isAnimationActive={isAnimationActive}
                            dataKey="Awards With Known Financial Commitments"
                            fill={brightColours[datum['Category Value']]}
                            stackId="a"
                            background={{ fill: '#eee' }}
                            shape={barShapeKeepingBackground}
                        />
                        
                        <Bar
                            isAnimationActive={isAnimationActive}
                            dataKey="Awards With Unspecified Financial Commitments"
                            fill={dimColours[datum['Category Value']]}
                            stackId="a"
                        />
                    </RechartBarChart>
                </ResponsiveContainer>
            </div>

            <div className="self-center pl-2 md:pr-6 col-span-1 md:col-span-1 justify-self-end">
                <p className="total-grants-number text-xs text-gray-600">{datum['Total Awards']}</p>
            </div>

            <div className="col-span-3 md:col-span-1">
                <ResponsiveContainer width="100%" height={20}>
                    <RechartBarChart
                        data={[datum]}
                        layout="vertical"
                        margin={{
                            left: 0,
                            right: 0,
                            top: 0,
                            bottom: 0,
                        }}
                        onMouseEnter={(nextState, event) =>
                            onChartMouseEnterOrMove(nextState, event, amountSeries)
                        }
                        onMouseMove={(nextState, event) =>
                            onChartMouseEnterOrMove(nextState, event, amountSeries)
                        }
                        onMouseLeave={onChartMouseLeave}
                    >
                        <XAxis
                            type="number"
                            hide={true}
                            domain={[0, maxAmountCommitted]}
                        />

                        <YAxis
                            type="category"
                            dataKey={'Category Label'}
                            axisLine={false}
                            tickLine={false}
                            hide={true}
                        />

                        <Bar
                            isAnimationActive={isAnimationActive}
                            dataKey="Known Financial Commitments (USD)"
                            fill={brightColours[datum['Category Value']]}
                            background={{ fill: '#eee' }}
                            shape={barShapeKeepingBackground}
                        />
                    </RechartBarChart>
                </ResponsiveContainer>
            </div>

            <div className="self-center pl-2 col-span-1 md:col-span-1 justify-self-end">
                <p className="dollar-amount-text text-xs text-gray-600">
                    {dollarValueFormatter(
                        datum['Known Financial Commitments (USD)']
                    )}
                </p>
            </div>
        </>
    )
}

function BarListRowTooltipContent({ nextState }: any) {
    const items = nextState.activePayload.map((payload: any) => ({
        label: payload.name,
        value:
            payload.dataKey === 'Known Financial Commitments (USD)'
                ? dollarValueFormatter(payload.value)
                : payload.value,
        colour: payload.color,
    }))

    return <TooltipContent items={items} />
}
