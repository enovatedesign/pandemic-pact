import { execFileSync } from 'child_process'
import fs from 'fs-extra'
import os from 'os'
import path from 'path'
import dataSources from './config/data-sources'
import { watchedFiles } from './config/figshare-watch'
import {
    applyUpdates,
    commitMessage,
    compareFiles,
    describeUpdate,
    FigshareArticle,
    FileProbe,
    FileUpdate,
    findUnrecognisedFiles,
    findUpdates,
    parseHeadings,
} from './helpers/figshare-updates'
import { error, info, warn } from './helpers/log'

/**
 * Pins the client's newest Figshare files in data-sources.ts, for the hourly
 * check_figshare_updates job to commit. See docs/dataset-updates.md.
 *
 * Leaves its results in FIGSHARE_REPORT_DIR: commit-message.txt when there is
 * something to commit, discord.txt when there is something to tell people.
 * DRY_RUN=true reports without changing data-sources.ts.
 */

const DATA_SOURCES_PATH = 'scripts/config/data-sources.ts'
const REPORT_DIR = process.env.FIGSHARE_REPORT_DIR || path.join(os.tmpdir(), 'figshare-update')
const HEADING_BYTES = 512 * 1024

// An unresolved problem fails every hourly run, but is only announced while the
// release that caused it is this recent.
const ANNOUNCE_WINDOW_MS = 2 * 60 * 60 * 1000

main().catch(e => {
    error(e instanceof Error ? e.message : String(e))
    process.exit(1)
})

async function main() {
    fs.emptyDirSync(REPORT_DIR)

    const articleIds = [...new Set(watchedFiles.map(watched => watched.articleId))]
    const articles = await Promise.all(articleIds.map(fetchArticle))

    const { updates: available, problems } = findUpdates(watchedFiles, articles, dataSources)
    const updates = available.filter(update => !wasPinnedBefore(update))

    for (const { watched, from, to } of updates) {
        const [current, next] = await Promise.all([probeFile(from), probeFile(to)])
        problems.push(...compareFiles(watched.label, current, next))
    }

    const unrecognised = findUnrecognisedFiles(watchedFiles, articles)
        .map(file => `Unrecognised new file, ignored: ${file}`)
    unrecognised.forEach(warn)

    const recentlyPublished = articles.some(
        article => Date.now() - new Date(article.published_date).getTime() < ANNOUNCE_WINDOW_MS,
    )

    if (problems.length > 0) {
        problems.forEach(error)
        writeReport('discord.txt', recentlyPublished ? [...problems, ...unrecognised] : [])
        process.exit(1)
    }

    if (updates.length === 0) {
        info('Every watched file is already pinned to its newest version')

        if (recentlyPublished && unrecognised.length > 0) {
            writeReport('discord.txt', unrecognised)
        }

        return
    }

    updates.map(describeUpdate).forEach(info)

    if (process.env.DRY_RUN === 'true') {
        info(`DRY_RUN set, leaving ${DATA_SOURCES_PATH} alone. Would commit:\n\n${commitMessage(updates)}`)
        return
    }

    fs.writeFileSync(DATA_SOURCES_PATH, applyUpdates(fs.readFileSync(DATA_SOURCES_PATH, 'utf8'), updates))
    writeReport('commit-message.txt', [commitMessage(updates)])
    writeReport('discord.txt', [...updates.map(describeUpdate), ...unrecognised])
}

/**
 * The public endpoint, not the account one: it only shows published versions, so
 * an upload still in progress is never picked up.
 */
async function fetchArticle(articleId: number): Promise<FigshareArticle> {
    const response = await fetch(`https://api.figshare.com/v2/articles/${articleId}`)

    if (!response.ok) {
        throw new Error(`Figshare article ${articleId} returned ${response.status} ${response.statusText}`)
    }

    const article = await response.json()

    if (!Array.isArray(article.files)) {
        throw new Error(`Figshare article ${articleId} came back without a file list`)
    }

    return article
}

/**
 * Reads a file's size and headings without downloading all of it. Works by ID
 * alone, so it still finds a pinned file the client has since removed.
 */
async function probeFile(fileId: number): Promise<FileProbe> {
    const response = await fetch(`https://ndownloader.figshare.com/files/${fileId}`, {
        headers: { Range: `bytes=0-${HEADING_BYTES - 1}` },
    })
    const size = Number(response.headers.get('content-range')?.split('/')[1])

    if (response.status !== 206 || !size) {
        await response.body?.cancel()
        throw new Error(`Could not read the start of Figshare file ${fileId}: ${response.status} ${response.statusText}`)
    }

    return { size, headings: await parseHeadings(await response.text()) }
}

/**
 * An ID that was pinned before and no longer is was rolled back on purpose, so
 * don't put it back. Needs the full git history.
 */
function wasPinnedBefore({ watched, to }: FileUpdate): boolean {
    const commits = execFileSync(
        'git',
        ['log', '--format=%h', `-S${watched.configKey}: ${to},`, '--', DATA_SOURCES_PATH],
        { encoding: 'utf8' },
    ).trim()

    if (commits) {
        warn(`${watched.label}: skipping ${to}, which was pinned before and then rolled back`)
    }

    return commits !== ''
}

function writeReport(filename: string, lines: string[]) {
    fs.outputFileSync(path.join(REPORT_DIR, filename), lines.join('\n'))
}
