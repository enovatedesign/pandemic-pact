interface Props {
    /** What to say. Leave it empty until there's news: only changes are read out. */
    message: string
}

// Reads `message` out to screen-reader users whenever it changes, without
// interrupting them. Render it from the start, empty, so the first message
// counts as a change.
export default function LiveAnnouncement({ message }: Props) {
    return (
        <p className="sr-only" role="status" aria-live="polite">
            {message}
        </p>
    )
}
