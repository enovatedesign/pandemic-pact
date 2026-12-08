import type { Metadata } from 'next'
import NotFoundPage from '@/app/components/NotFound/NotFoundPage'
import Figure from '@/app/components/NotFound/Figure'
import homepageTotals, { formatTotal } from '@/app/helpers/homepage-totals'

export const metadata: Metadata = {
    title: 'Clinical research registration not found | Pandemic PACT Tracker',
    description: 'There is no clinical research registration with this ID in the Pandemic PACT dataset. Search the clinical research registrations we track instead.',
}

export default function ClinicalTrialNotFound() {
    // Optional: the clinical trials pipeline can leave this total out (see homepage-totals.ts).
    const total = homepageTotals.totalClinicalTrials

    return (
        <NotFoundPage
            heading="Clinical research registration not found"
            body={
                <>
                    {total ? (
                        <>We track <Figure>{formatTotal(total)}</Figure> clinical research registrations, but this one isn&apos;t in the dataset.</>
                    ) : (
                        <>This clinical research registration isn&apos;t in the dataset.</>
                    )} The ID may be mistyped, or the registration may have been removed since the data was last updated.
                </>
            }
            searchAction="/clinical-trials/explore"
            searchLabel="Trial search"
        />
    )
}
