import dataSources from './data-sources'

export interface WatchedFile {
    label: string
    articleId: number
    /** Matched exactly. The client publishes each release under the same name. */
    filename: string
    /** The data-sources.ts entry that pins this file's ID. */
    configKey: keyof typeof dataSources
}

/**
 * Files check-figshare-updates.ts keeps up to date. RRNA is absent because its
 * files still carry dated names, so there is no stable name to match: bump those
 * IDs by hand until the client adopts fixed ones.
 */
export const watchedFiles: WatchedFile[] = [
    {
        label: 'Grants dataset',
        articleId: dataSources.FIGSHARE_ARTICLE_ID,
        filename: 'PandemicPACT-Dataset.csv',
        configKey: 'FIGSHARE_GRANTS_FILE_ID',
    },
    {
        label: 'Grants data dictionary',
        articleId: dataSources.FIGSHARE_ARTICLE_ID,
        filename: 'PandemicPACT-DataDictionary.csv',
        configKey: 'FIGSHARE_DATA_DICTIONARY_FILE_ID',
    },
    {
        label: 'Outbreaks',
        articleId: dataSources.FIGSHARE_ARTICLE_ID,
        filename: 'Outbreaks.csv',
        configKey: 'FIGSHARE_OUTBREAKS_FILE_ID',
    },
    {
        label: 'Clinical trials dataset',
        articleId: dataSources.FIGSHARE_CLINICAL_TRIALS_ARTICLE_ID,
        filename: 'Clinical Trials-Dataset.csv',
        configKey: 'FIGSHARE_CLINICAL_TRIALS_FILE_ID',
    },
    {
        label: 'Clinical trials data dictionary',
        articleId: dataSources.FIGSHARE_CLINICAL_TRIALS_ARTICLE_ID,
        filename: 'Clinical Trials-DataDictionary.csv',
        configKey: 'FIGSHARE_CLINICAL_TRIALS_DATA_DICTIONARY_FILE_ID',
    },
]
