import { parseString } from 'fast-csv'
import type { WatchedFile } from '../config/figshare-watch'

export const UPDATE_MARKER = '[AUTOMATIC_DATASET_UPDATE]'

// A new file this much smaller than the one it replaces is treated as truncated.
const MAX_SHRINK = 0.2

export interface FigshareArticle {
    id: number
    published_date: string
    files: { id: number; name: string }[]
}

export interface FileProbe {
    size: number
    headings: string[]
}

export interface FileUpdate {
    watched: WatchedFile
    from: number
    to: number
}

/**
 * Finds the watched files whose newest published ID is above the pinned one.
 * The client adds files rather than replacing them, so a name can match several
 * and the highest ID wins. Never moves a pin backwards.
 */
export function findUpdates(
    watchedFiles: WatchedFile[],
    articles: FigshareArticle[],
    pinnedIds: Record<string, unknown>,
) {
    const updates: FileUpdate[] = []
    const problems: string[] = []

    for (const watched of watchedFiles) {
        const files = articles.find(article => article.id === watched.articleId)?.files ?? []
        const matchingIds = files.filter(file => file.name === watched.filename).map(file => file.id)

        if (matchingIds.length === 0) {
            problems.push(`${watched.label}: no file named "${watched.filename}" in article ${watched.articleId}`)
            continue
        }

        const from = Number(pinnedIds[watched.configKey])
        const to = Math.max(...matchingIds)

        if (to > from) {
            updates.push({ watched, from, to })
        }
    }

    return { updates, problems }
}

/**
 * CSVs newer than everything watched in their article, under a name we don't
 * know: most likely a release uploaded with the wrong filename.
 */
export function findUnrecognisedFiles(watchedFiles: WatchedFile[], articles: FigshareArticle[]): string[] {
    return articles.flatMap(article => {
        const names = watchedFiles.filter(watched => watched.articleId === article.id).map(watched => watched.filename)
        const newestWatchedId = Math.max(0, ...article.files.filter(file => names.includes(file.name)).map(file => file.id))

        return article.files
            .filter(file => file.id > newestWatchedId && /\.csv$/i.test(file.name))
            .map(file => `"${file.name}" (${file.id}) in article ${article.id}`)
    })
}

/** Reasons not to publish the new file unattended. Added columns are fine. */
export function compareFiles(label: string, current: FileProbe, next: FileProbe): string[] {
    const problems: string[] = []
    const removed = current.headings.filter(heading => !next.headings.includes(heading))

    if (removed.length > 0) {
        const listed = removed.slice(0, 10).join(', ')
        const more = removed.length > 10 ? ` and ${removed.length - 10} more` : ''
        problems.push(`${label}: columns removed or renamed: ${listed}${more}`)
    }

    if (next.size < current.size * (1 - MAX_SHRINK)) {
        problems.push(`${label}: shrank from ${current.size} to ${next.size} bytes`)
    }

    return problems
}

/** Rewrites only the pinned IDs, leaving the rest of the source untouched. */
export function applyUpdates(source: string, updates: FileUpdate[]): string {
    return updates.reduce((result, { watched, from, to }) => {
        const pinned = `${watched.configKey}: ${from},`

        if (result.split(pinned).length !== 2) {
            throw new Error(`Expected exactly one "${pinned}" in data-sources.ts`)
        }

        return result.replace(pinned, `${watched.configKey}: ${to},`)
    }, source)
}

export function describeUpdate({ watched, from, to }: FileUpdate): string {
    return `${watched.label}: ${from} → ${to}`
}

export function commitMessage(updates: FileUpdate[]): string {
    return [
        `Update ${updates.map(update => update.watched.label.toLowerCase()).join(', ')} from Figshare`,
        '',
        ...updates.map(describeUpdate),
        '',
        UPDATE_MARKER,
        '',
    ].join('\n')
}

/** Reads the heading row from the start of a CSV, which may be cut off mid-file. */
export async function parseHeadings(csvStart: string): Promise<string[]> {
    const rows: string[][] = await new Promise((resolve, reject) => {
        const parsed: string[][] = []
        // The chunk can end inside a quoted cell, so stop at the end of the row.
        parseString(firstRow(csvStart), { headers: false, trim: true })
            .on('error', reject)
            .on('data', row => parsed.push(row))
            .on('end', () => resolve(parsed))
    })

    return rows[0]
}

function firstRow(csvStart: string): string {
    let quoted = false

    for (let i = 0; i < csvStart.length; i++) {
        if (csvStart[i] === '"') quoted = !quoted
        if (!quoted && csvStart[i] === '\n') return csvStart.slice(0, i)
    }

    throw new Error('No complete heading row found')
}
