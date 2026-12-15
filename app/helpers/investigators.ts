type Investigator = { title?: string; firstName?: string; lastName?: string }

/** One display string per investigator who has any name part; blank entries are dropped. */
export function investigatorDisplayNames(investigators: Investigator[] = []): string[] {
    return investigators
        .map(({ title, firstName, lastName }) =>
            [title, firstName, lastName]
                .map(part => (part ?? '').trim())
                .filter(Boolean)
                .join(' '),
        )
        .filter(Boolean)
}
