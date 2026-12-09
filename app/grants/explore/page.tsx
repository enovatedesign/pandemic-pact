import { Suspense } from "react"
import type { Metadata } from 'next'

import { fetchMetadataFromCraft } from "../../helpers/cms-page"
import { queryAnnouncements } from "../../helpers/announcement-query"

import Layout from "../../components/Layout"
import ExploreSkeleton from "../../components/ExploreSkeleton"
import ExplorePageClient from "./ExplorePageClient"

export async function generateMetadata(): Promise<Metadata> {
    return fetchMetadataFromCraft('grants')
}

export default async function Explore() {
    const announcements = await queryAnnouncements()

    //  `ExplorePageClient` reads the URL, so it can only render on the client:
    //  https://nextjs.org/docs/messages/deopted-into-client-rendering
    //  Keeping the `Suspense` around it alone lets the rest of the page prerender.
    return (
        <Layout
            title="Award Search"
            showSummary={true}
            summary="Find, filter and explore award abstracts, linked publications and other curated data on research awards for infectious disease with a pandemic potential."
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
