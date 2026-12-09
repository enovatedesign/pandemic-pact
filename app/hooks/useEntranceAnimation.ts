'use client'

import { useEffect, useRef } from 'react'
import { useSpring } from '@react-spring/web'

// How far below its resting place an element starts its entrance.
const ENTRANCE_OFFSET = 100

/**
 * Fades and slides an element up the first time it's scrolled into view. An
 * element that's already on screen when it first appears stays where it is,
 * so a chart replacing a placeholder the visitor can see doesn't move.
 *
 * Elements render at rest (including on the server). The observer's first
 * report reflects the first painted layout, after anything above has settled,
 * and only an element that was off screen then drops to its starting position.
 * Visitors who ask for reduced motion get no entrance at all.
 */
export default function useEntranceAnimation<T extends Element>() {
    const ref = useRef<T>(null)

    const [style, springApi] = useSpring(() => ({ opacity: 1, y: 0 }))

    useEffect(() => {
        const element = ref.current

        if (!element) return

        let firstReport = true

        const observer = new IntersectionObserver(([entry]) => {
            if (firstReport) {
                firstReport = false

                // Read here, not with react-spring's useReducedMotion, which
                // only settles after mount and could be too late to stop this.
                const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

                if (entry.isIntersecting || reducedMotion) {
                    observer.disconnect()
                } else {
                    springApi.set({ opacity: 0, y: ENTRANCE_OFFSET })
                }

                return
            }

            if (entry.isIntersecting) {
                springApi.start({ opacity: 1, y: 0 })
                observer.disconnect()
            }
        })

        observer.observe(element)

        return () => observer.disconnect()
    }, [springApi])

    return [ref, style] as const
}
