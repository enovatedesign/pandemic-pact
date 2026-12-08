import type { Metadata } from 'next'
import NotFoundPage from './components/NotFound/NotFoundPage'

export const metadata: Metadata = {
    title: 'Page not found | Pandemic PACT Tracker',
    description: 'There is no page at this address. Search the awards Pandemic PACT tracks, or head back to the homepage.',
}

/**
 * Handles unmatched URLs and notFound() from any segment without its own
 * not-found.tsx (in practice, the CMS pages in app/[...slug]).
 *
 * There is deliberately no root loading.tsx: a not-found rendered inside a
 * streamed response goes out with a 200 rather than a 404.
 */
export default function NotFound() {
    return <NotFoundPage />
}
