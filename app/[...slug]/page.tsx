import { cache } from 'react'
import PageClient from '../components/PageClient'
import {notFound, redirect} from 'next/navigation'
import type {Metadata, ResolvingMetadata} from 'next'
import {
    generateStaticParamsForCmsPages,
    getPageContent,
    Parameters,
    fetchMetadataFromCraft
} from '../helpers/cms-page'
import { queryAnnouncements } from '../helpers/announcement-query'

type generateMetadataProps = {
    params: Promise<Parameters>
}

/**
 * The entry's content, or notFound() or redirect() when it can't be shown as a
 * page. generateMetadata runs this too: metadata is streamed, so a page that 404s
 * while generateMetadata returns the entry's title would swap not-found.tsx's
 * title for the entry's once it loads. Cached per request, as the CMS queries are
 * POSTs, which fetch doesn't dedupe.
 */
const loadPage = cache(async (uri: string) => {
    const data = await getPageContent({ slug: uri.split('/') })

    if (!data) {
        notFound()
    }

    if (data.entry.typeHandle === 'redirect') {
        const children = data.entry.children ?? []
        const redirectEntry = data.entry.redirectEntry ?? []
        const redirectUrl = children.length > 0
            ? children[0].url
            : redirectEntry.length > 0
                ? redirectEntry[0].url
                : null

        if (redirectUrl) {
            redirect(redirectUrl)
        }

        notFound()
    }

    return data
})

export async function generateMetadata({ params }: generateMetadataProps, parent: ResolvingMetadata): Promise<Metadata> {
    const uri = (await params).slug.join('/')

    await loadPage(uri)

    return fetchMetadataFromCraft(uri)
}

export async function generateStaticParams() {
    return generateStaticParamsForCmsPages()
}

export default async function Page({ params }: { params: Promise<Parameters> }) {
    const data = await loadPage((await params).slug.join('/'))

    const announcements = await queryAnnouncements()

    return (
        <>
            <PageClient data={data} announcements={announcements} />
        </>
    )
}
