/**
 * The site calls them awards, but these field names are also search index
 * fields and URL parameters, so only the downloaded CSV's header row is renamed.
 */
const exportHeaders: Record<string, string> = {
    GrantID: 'AwardID',
    PubMedGrantId: 'PubMedAwardId',
    GrantTitleOriginal: 'AwardTitleOriginal',
    GrantTitleEng: 'AwardTitleEng',
    GrantStartYear: 'AwardStartYear',
    GrantEndYear: 'AwardEndYear',
    GrantAmountConverted: 'AwardAmountConverted',
}

export const exportHeader = (field: string): string => exportHeaders[field] ?? field
