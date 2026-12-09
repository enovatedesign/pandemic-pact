import { Suspense } from 'react'
import type { Metadata } from 'next'

import { queryAnnouncements } from '../../helpers/announcement-query'

import Layout from '../../components/Layout'
import ExploreSkeleton from '../../components/ExploreSkeleton'
import ClinicalTrialsCoverageInfoModal from '../ClinicalTrialsCoverageInfoModal'
import ExplorePageClient from './ExplorePageClient'

export const metadata: Metadata = {
    title: 'Clinical Research Registrations — Explore',
}

export default async function ClinicalTrialsExplore() {
    const announcements = await queryAnnouncements()

    //  `ExplorePageClient` reads the URL, so it can only render on the client:
    //  https://nextjs.org/docs/messages/deopted-into-client-rendering
    //  Keeping the `Suspense` around it alone lets the rest of the page prerender.
    return (
        <Layout
            title="Clinical Research Registrations Search"
            showSummary={true}
            summary={
                // A div, not a p: the info modal renders a Headless UI Dialog
                // (a div) inline here, which the HTML parser would hoist out of a
                // p, breaking hydration.
                <div className="mt-2 text-white/50 lg:text-xl">
                    Find, filter and explore registered clinical trials for infectious
                    diseases with a pandemic potential.{' '}
                    <ClinicalTrialsCoverageInfoModal
                        customButtonClasses="inline-flex align-middle"
                        iconSize="size-5 lg:size-6"
                    />
                </div>
            }
            announcements={announcements}
        >
            <div className="container mx-auto my-6 lg:my-12">
                <Suspense fallback={<ExploreSkeleton />}>
                    <ExplorePageClient />
                </Suspense>
            </div>
        </Layout>
    )
}
