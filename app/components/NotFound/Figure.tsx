import type { ReactNode } from 'react'

/** A highlighted figure in the 404 pages' body copy, e.g. "$34 billion". */
export default function Figure({ children }: { children: ReactNode }) {
    return <strong className="text-primary font-bold">{children}</strong>
}
