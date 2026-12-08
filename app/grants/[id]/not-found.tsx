import type { Metadata } from 'next'
import NotFoundPage from '@/app/components/NotFound/NotFoundPage'
import Figure from '@/app/components/NotFound/Figure'
import homepageTotals, { formatTotal } from '@/app/helpers/homepage-totals'

export const metadata: Metadata = {
    title: 'Award not found | Pandemic PACT Tracker',
    description: 'There is no award with this ID in the Pandemic PACT dataset. Search the awards we track instead.',
}

export default function AwardNotFound() {
    const { totalGrants, totalCommittedUsd } = homepageTotals

    return (
        <NotFoundPage
            heading="Award not found"
            body={
                <>
                    We track over <Figure>{formatTotal(totalCommittedUsd, '$')}</Figure> in research funding across <Figure>{formatTotal(totalGrants)}</Figure> awards, but this one isn&apos;t in the dataset. The ID may be mistyped, or the award may have been removed since the data was last updated.
                </>
            }
            searchAction="/grants/explore"
            searchLabel="Award search"
        />
    )
}
