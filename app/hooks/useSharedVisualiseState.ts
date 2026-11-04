'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

import { getKvDatabase } from '../helpers/kv'
import { SharedState, unpackSharePayload } from '../helpers/share'

/**
 * The sidebar state stored behind a visualise page's `?share=` link, or null
 * until it loads (and for good when there is no link). Pages decide which
 * dataset the restored filters belong to.
 */
export default function useSharedVisualiseState() {
    const params = useSearchParams()
    const sharedFiltersId = params.get('share')

    const [sharedState, setSharedState] = useState<SharedState | null>(null)

    useEffect(() => {
        if (!sharedFiltersId) {
            return
        }

        getKvDatabase(sharedFiltersId).then(payload =>
            setSharedState(unpackSharePayload(payload)),
        )
    }, [sharedFiltersId])

    return { sharedFiltersId, sharedState }
}
