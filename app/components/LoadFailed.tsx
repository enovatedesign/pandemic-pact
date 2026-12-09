import Button from './Button'

interface Props {
    title: string
    message: string
    onRetry: () => void
}

// Shown in place of content that failed to load, with a way to try again.
export default function LoadFailed({ title, message, onRetry }: Props) {
    return (
        <div
            role="alert"
            className="flex flex-col items-start gap-4 bg-white p-4 md:p-6 lg:p-8 rounded-xl border-2 border-gray-200"
        >
            <p className="text-lg lg:text-xl text-secondary">
                {title}
            </p>

            <p>{message}</p>

            <Button size="small" onClick={onRetry}>
                Try again
            </Button>
        </div>
    )
}
