import SkeletonBlock from '../../SkeletonBlock'

// The shape of a `Card`, for loading skeletons. Pulses with its parent.
export default function CardSkeleton() {
    return (
        <div
            className="flex flex-col bg-white border-2 border-gray-200 rounded-2xl overflow-hidden"
            aria-hidden="true"
        >
            <SkeletonBlock className="rounded-none aspect-[16/10]" />

            <div className="p-6 space-y-3">
                <SkeletonBlock className="h-7 w-3/4" />
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-5/6" />
            </div>
        </div>
    )
}
