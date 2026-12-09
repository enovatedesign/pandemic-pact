import Block from './SkeletonBlock'

// Mirrors the shapes of the explore page's search input, filter panel and
// results, so the page doesn't jump when the real content hydrates in.

const repeat = (count: number, className: string) =>
    Array.from({ length: count }, (_, index) => (
        <Block key={index} className={className} />
    ))

// Also shown by the page itself until the first search returns, as the results
// can't be fetched until the stored filters have been read on mount.
export function ExploreResultsSkeleton() {
    return (
        <div role="status" className="motion-safe:animate-pulse">
            <div aria-hidden="true">
                <Block className="h-6 w-32" />

                <div className="mt-4 flex flex-col space-y-8 lg:space-y-12 bg-white p-4 md:p-6 lg:p-8 rounded-xl border-2 border-gray-200">
                    {Array.from({ length: 4 }, (_, index) => (
                        <div key={index} className="space-y-3">
                            <Block className="h-6 lg:h-8 w-3/4" />
                            <Block className="h-4 w-full" />
                            <Block className="h-4 w-5/6" />
                            <Block className="h-14 rounded-2xl" />
                        </div>
                    ))}
                </div>
            </div>

            <span className="sr-only">Loading results…</span>
        </div>
    )
}

export default function ExploreSkeleton() {
    return (
        <div className="flex flex-col space-y-6 lg:space-y-8 mt-6">
            <div className="space-y-3 motion-safe:animate-pulse" aria-hidden="true">
                <div className="flex items-center gap-x-4">
                    <div className="h-[52px] w-full rounded-xl border-2 border-gray-200 bg-white" />
                    <Block className="size-6 shrink-0 rounded-full" />
                </div>

                <div className="w-full rounded-xl border-2 bg-gray-100 p-3">
                    <div className="flex items-center justify-between mx-4 h-9">
                        <Block className="h-5 w-36" />
                        <Block className="h-5 w-56 hidden md:block" />
                    </div>

                    <div className="rounded-lg bg-white p-6 space-y-4">
                        <Block className="h-4 w-64" />
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 pb-4 border-b-2 border-gray-100">
                            {repeat(3, 'h-[38px]')}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {repeat(8, 'h-[38px]')}
                        </div>
                        <div className="flex justify-end gap-2 pt-3 border-t-2 border-gray-100">
                            {repeat(2, 'h-8 w-32 rounded-full')}
                        </div>
                    </div>
                </div>

                <Block className="h-6 w-40" />
            </div>

            <ExploreResultsSkeleton />
        </div>
    )
}
