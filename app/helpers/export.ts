export const fullDataFilename = 'grants/pandemic-pact-grants.csv'
export const filteredDataFilename = 'pandemic-pact-filtered-awards.csv'

export const fullRrnaDataFilename = 'rrna/pandemic-pact-rrna-studies.csv'
export const rrnaFilteredDataFilename = 'rrna/pandemic-pact-filtered-rrna-studies.csv'

export const clinicalTrialsFullDataFilename =
    'clinical-trials/pandemic-pact-clinical-trials.csv'
export const clinicalTrialsFilteredDataFilename =
    'pandemic-pact-filtered-clinical-trials.csv'

export async function fetchCsv(filename = fullDataFilename) {
    const response = await fetch(`/export/${filename}`)

    // The export CSVs are generated at build time (public/export is gitignored).
    // If the file is missing on a given deployment the server returns an error
    // page, not the CSV — fail loudly rather than letting the caller download an
    // HTML/fallback body saved as a .csv.
    if (!response.ok) {
        throw new Error(
            `Failed to fetch export CSV "/export/${filename}": ${response.status} ${response.statusText}`,
        )
    }

    return response.text()
}

export { filterCsv } from './csv-filter'

/** The site calls them awards, but the generated exports keep `grants` in their paths. */
const downloadNames: Record<string, string> = {
    [fullDataFilename]: 'pandemic-pact-awards.csv',
    '100-days-mission/100-days-mission-grants.csv': '100-days-mission-awards.csv',
    'pandemic-intelligence/pandemic-intelligence-grants.csv': 'pandemic-intelligence-awards.csv',
}

/**
 * Callers may pass an export path, and browsers turn its `/` into `_` rather than
 * dropping the folder, so only the last segment is used as the saved name.
 */
export function downloadCsv(csv: string, filename: string) {
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url
    a.download = downloadNames[filename] ?? filename.split('/').pop()!
    a.click()

    window.URL.revokeObjectURL(url)
    a.remove()
}
