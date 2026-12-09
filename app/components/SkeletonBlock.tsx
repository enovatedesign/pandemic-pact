// A grey placeholder shape for loading skeletons. Size it with `className`.
export default function SkeletonBlock({ className = '' }: { className?: string }) {
    return <div className={`bg-gray-200 rounded-lg ${className}`} />
}
