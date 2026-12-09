'use client'

import { useEffect, useState } from 'react'

export type DatasetStatus = 'loading' | 'failed' | 'ready'

// One shared empty array, so pages that memoise on the dataset don't recompute
// every render while it's loading or after it has failed.
const NO_DATA: any[] = []

/**
 * Loads a visualise page's dataset (a JSON array) once, with a status the page
 * can show and a `retry` for when it fails. Nothing is fetched while `url` is
 * null, and the status stays `loading`.
 */
export default function useDataset(url: string | null) {
    // Bumped by `retry` to fetch the same URL again.
    const [attempt, setAttempt] = useState(0)

    // The last fetch to finish. It only counts for the current URL and attempt,
    // so a retry shows as loading again without being flagged by hand.
    const [result, setResult] = useState<{ url: string | null, attempt: number, data: any[] | null } | null>(null)

    useEffect(() => {
        if (url === null) return

        let superseded = false

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load ${url}: ${response.status} ${response.statusText}`)
                }

                return response.json()
            })
            .then(data => {
                if (!superseded) setResult({ url, attempt, data })
            })
            .catch(error => {
                if (superseded) return

                console.error(error)
                setResult({ url, attempt, data: null })
            })

        return () => {
            superseded = true
        }
    }, [url, attempt])

    const current = result?.url === url && result.attempt === attempt ? result : null

    const status: DatasetStatus = current === null ? 'loading' : current.data === null ? 'failed' : 'ready'

    return {
        data: current?.data ?? NO_DATA,
        status,
        retry: () => setAttempt(previous => previous + 1),
    }
}
