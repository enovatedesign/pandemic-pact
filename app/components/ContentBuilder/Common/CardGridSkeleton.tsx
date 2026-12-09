import CardSkeleton from './CardSkeleton'

interface Props {
    /** The block's card limit; a block without one shows a single row. */
    count?: number | null
}

// Placeholder cards in the same grid as the news and publication listings,
// shown while their entries load.
export default function CardGridSkeleton({ count }: Props) {
    return (
        <div role="status" className="motion-safe:animate-pulse">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: Math.min(count || 4, 12) }, (_, index) => (
                    <CardSkeleton key={index} />
                ))}
            </div>

            <span className="sr-only">Loading…</span>
        </div>
    )
}
