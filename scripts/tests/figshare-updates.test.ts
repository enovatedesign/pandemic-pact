import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'fs'
import dataSources from '../config/data-sources'
import { watchedFiles, WatchedFile } from '../config/figshare-watch'
import {
    applyUpdates,
    commitMessage,
    compareFiles,
    findUnrecognisedFiles,
    findUpdates,
    parseHeadings,
    UPDATE_MARKER,
} from '../helpers/figshare-updates'

const watched: WatchedFile = {
    label: 'Grants dataset',
    articleId: 1,
    filename: 'Dataset.csv',
    configKey: 'FIGSHARE_GRANTS_FILE_ID',
}

const article = (...files: [number, string][]) => ({
    id: 1,
    published_date: '2026-12-22T19:30:25Z',
    files: files.map(([id, name]) => ({ id, name })),
})

const find = (pinned: number, ...files: [number, string][]) =>
    findUpdates([watched], [article(...files)], { FIGSHARE_GRANTS_FILE_ID: pinned })

test('an unchanged file is not an update', () => {
    assert.deepEqual(find(10, [10, 'Dataset.csv']), { updates: [], problems: [] })
})

test('the newest of several files with the same name wins', () => {
    const { updates } = find(10, [10, 'Dataset.csv'], [30, 'Dataset.csv'], [20, 'Dataset.csv'], [40, 'Other.csv'])

    assert.deepEqual(updates, [{ watched, from: 10, to: 30 }])
})

test('a pin is never moved to an older file', () => {
    assert.deepEqual(find(20, [10, 'Dataset.csv']).updates, [])
})

test('a missing filename is a problem', () => {
    assert.equal(find(10, [11, 'Dataset_V2.csv']).problems.length, 1)
})

test('a newer CSV under an unknown name is reported', () => {
    const files = (...list: [number, string][]) => findUnrecognisedFiles([watched], [article(...list)])

    assert.equal(files([10, 'Dataset.csv'], [11, 'Dataset_V2.csv']).length, 1)
    assert.equal(files([10, 'Dataset.csv'], [9, 'Dataset_V1.csv'], [11, 'Map.xlsx']).length, 0)
})

test('removed columns and shrunken files are problems, added columns are not', () => {
    const current = { size: 100, headings: ['a', 'b'] }

    assert.deepEqual(compareFiles('X', current, { size: 81, headings: ['b', 'a', 'c'] }), [])
    assert.match(compareFiles('X', current, { size: 100, headings: ['a', 'c'] })[0], /renamed: b/)
    assert.match(compareFiles('X', current, { size: 79, headings: ['a', 'b'] })[0], /shrank/)
})

test('headings survive quoting, a byte order mark and a truncated chunk', async () => {
    assert.deepEqual(await parseHeadings('\uFEFFa,"b, ""x""\nc", d \r\n1,"unfinished'), ['a', 'b, "x"\nc', 'd'])
    await assert.rejects(parseHeadings('a,b,c'))
})

test('every watched ID can be rewritten in the real config, and nothing else moves', () => {
    const source = fs.readFileSync('scripts/config/data-sources.ts', 'utf8')
    const updates = watchedFiles.map(file => ({ watched: file, from: Number(dataSources[file.configKey]), to: 99999999 }))
    const updated = applyUpdates(source, updates)
    const changedLines = updated.split('\n').filter((line, i) => line !== source.split('\n')[i])

    assert.equal(changedLines.length, watchedFiles.length)
    assert.throws(() => applyUpdates(source, [{ watched, from: 1, to: 2 }]))
})

test('the commit message carries the marker CI promotes on', () => {
    const message = commitMessage([{ watched, from: 10, to: 30 }])

    assert.match(message, /^Update grants dataset from Figshare\n\nGrants dataset: 10 → 30\n/)
    assert.ok(message.includes(UPDATE_MARKER))
})
