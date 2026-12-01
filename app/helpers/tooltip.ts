import { createContext, RefObject } from 'react'
import { TooltipRefProps } from 'react-tooltip'

/**
 * From React 19, `useRef<T>(null)` is typed `RefObject<T | null>` rather than
 * `RefObject<T>`, so the null has to be inside the RefObject for the providers to
 * type-check. The outer `| null` stays for the default value, which has no ref at all.
 */
export const TooltipContext = createContext<{
    tooltipRef: RefObject<TooltipRefProps | null> | null
}>({
    tooltipRef: null,
})

export const rechartBaseTooltipProps = {
    position:
        typeof window !== 'undefined' && window.innerWidth < 768
            ? { x: 0 }
            : undefined,
    isAnimationActive: false,
    wrapperStyle: { zIndex: 9999 },
}

export const sharedTooltipStyle = { zIndex: 60 }

export interface TooltipSeries {
    dataKey: string
    color?: string
    name?: string
}

/**
 * Recharts 3 stopped passing `activePayload` to a chart's mouse handlers, so a
 * handler that opens the shared tooltip has to rebuild it from the chart's own
 * data and bars. Returns undefined when the pointer is not over a data row.
 */
export const activePayloadFor = (nextState: any, data: any[], series: TooltipSeries[]) => {
    const row = data[Number(nextState?.activeTooltipIndex)]

    if (!nextState?.isTooltipActive || !row) {
        return undefined
    }

    return series.map(({ dataKey, color, name }) => ({
        dataKey,
        name: name ?? dataKey,
        value: row[dataKey],
        color,
        payload: row,
    }))
}
