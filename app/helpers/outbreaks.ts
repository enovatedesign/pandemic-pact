import { FilterSchema, scopeToFixedHierarchy } from './filters'
import { FixedSelectOptions } from './types'

export const EBOLA_BVD_OUTBREAK_ID = 'OBK_EBL_202605_1'

/**
 * Page-level constraints applied before user filters, shared by the awards and
 * clinical trials datasets: on an outbreak page, only records tagged with the
 * outbreak (when the CMS entry supplies its ID) and inside its pinned hierarchy.
 * On all other pages this is a no-op.
 */
export function scopeToOutbreakPage(
    records: any[],
    schema: FilterSchema[],
    { outbreakId, fixedSelectOptions }: { outbreakId?: string, fixedSelectOptions?: FixedSelectOptions },
) {
    const tagged = outbreakId
        ? records.filter(record => record.OutbreakIds?.includes(outbreakId))
        : records

    return fixedSelectOptions ? scopeToFixedHierarchy(tagged, schema, fixedSelectOptions) : tagged
}
