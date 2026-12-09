'use client'

import { Suspense, useEffect, useEffectEvent } from 'react'
import { useSearchParams } from 'next/navigation'

import { getKvDatabase } from '@/app/helpers/kv'
import { SharedState, unpackSharePayload } from '@/app/helpers/share'

interface Props {
    /** Called with the link's share ID, or `null` when there isn't one. */
    onSharedFiltersId?: (sharedFiltersId: string | null) => void
    /** Called with the saved state once a share link's filters have loaded. */
    onSharedState: (sharedState: SharedState) => void
    /** Called once with the page's query, for any other state the page restores from it. */
    onSearchParams?: (searchParams: URLSearchParams) => void
}

function SharedFiltersReader({ onSharedFiltersId, onSharedState, onSearchParams }: Props) {
    const searchParams = useSearchParams()
    const sharedFiltersId = searchParams.get('share')

    const reportId = useEffectEvent((id: string | null) => onSharedFiltersId?.(id))
    const reportState = useEffectEvent((sharedState: SharedState) => onSharedState(sharedState))
    const reportSearchParams = useEffectEvent(() => onSearchParams?.(new URLSearchParams(searchParams.toString())))

    useEffect(() => {
        reportSearchParams()
    }, [])

    useEffect(() => {
        reportId(sharedFiltersId)

        if (!sharedFiltersId) return

        let cancelled = false

        getKvDatabase(sharedFiltersId)
            .then(payload => {
                const sharedState = unpackSharePayload(payload)

                if (sharedState && !cancelled) {
                    reportState(sharedState)
                }
            })
            .catch(error => console.error(error))

        return () => {
            cancelled = true
        }
    }, [sharedFiltersId])

    return null
}

/**
 * Loads the filters saved behind a visualise page's `?share=` link.
 *
 * It's the only part of the page that reads the URL, which can't be known
 * when the page is prerendered. In its own `Suspense` boundary it keeps that
 * limitation to itself, so the rest of the page, charts included, is rendered
 * on the server rather than only in the browser.
 */
export default function SharedFiltersLoader(props: Props) {
    return (
        <Suspense fallback={null}>
            <SharedFiltersReader {...props} />
        </Suspense>
    )
}
