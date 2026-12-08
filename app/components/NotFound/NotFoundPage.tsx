'use client'

import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import styles from '../../css/components/masthead.module.css'
import Header from '../Header'
import UtilityBar from '../UtilityBar'
import FooterMenu from '../FooterMenu'
import FooterCopyrightStatement from '../FooterCopyrightStatement'
import useScrollLock from '../../hooks/useScrollLock'
import homepageTotals, { formatTotal } from '../../helpers/homepage-totals'
import DotMatrix404 from './DotMatrix404'
import Figure from './Figure'

interface Props {
    /** The page heading. Screen readers hear it prefixed with "404: ". */
    heading?: string
    body?: ReactNode
    /** The Explore page the search box submits to, as `?q=`. */
    searchAction?: string
    /**
     * The search box's label, for screen readers only. Matches the detail pages'
     * link back to the search, e.g. "Award search".
     */
    searchLabel?: string
}

const defaultBody = (
    <>
        We track over <Figure>{formatTotal(homepageTotals.totalCommittedUsd, '$')}</Figure> in research funding across <Figure>{formatTotal(homepageTotals.totalGrants)}</Figure> awards, but this page isn&apos;t one of them. It may have moved, or the link may be mistyped.
    </>
)

/**
 * The 404 page: a dot-matrix "404" over the homepage masthead, with a search box
 * to get visitors where they meant to go (the header carries the rest of the
 * site's navigation). Rendered by app/not-found.tsx and the award and clinical
 * trial segment variants, which pass their own copy and search target.
 */
export default function NotFoundPage({
    heading = 'Page not found',
    body = defaultBody,
    searchAction = '/grants/explore',
    searchLabel = 'Award search',
}: Props) {
    const [showMobileNav, setShowMobileNav] = useState(false)
    const searchId = useId()

    useScrollLock(showMobileNav)

    return (
        <>
            <div id="skiplink-container">
                <a href="#content" className="block bg-secondary text-center text-white w-full sr-only focus:not-sr-only focus:relative">
                    <span className="flex items-center justify-center py-3 lg:py-4 container">
                        Skip to main content
                    </span>
                </a>
            </div>

            <UtilityBar
                showMobileNav={showMobileNav}
                setShowMobileNav={setShowMobileNav}
            />

            <div className={`masthead-background ${styles.background} flex flex-col h-full min-h-screen relative pb-24 md:pb-28 lg:pb-12`}>

                <div aria-hidden="true" className="bg-dots bg-center bg-[length:75px_75px] bg-repeat absolute inset-0 opacity-40 pointer-events-none"></div>

                <Header className="w-full relative z-20" showMobileNav={showMobileNav} closeMobileNav={() => setShowMobileNav(false)} />

                <div className="grow flex flex-col relative z-10">

                    <main id="content" className="grow flex justify-center items-center">

                        <article aria-labelledby="page-title" className="container flex flex-col items-center gap-6 lg:gap-8 text-center">

                            <DotMatrix404 className="w-full max-w-4xl h-32 sm:h-48 md:h-56 lg:h-64" />

                            <h1 id="page-title" className="max-w-4xl text-white text-3xl font-light !leading-snug text-balance md:text-4xl lg:text-5xl">
                                <span className="sr-only">404: </span>
                                {heading}
                            </h1>

                            <p className="max-w-2xl text-white/80 text-pretty md:text-lg">
                                {body}
                            </p>

                            <form method="get" action={searchAction} role="search" className="w-full max-w-xl mt-2 lg:mt-4">
                                {/* Screen readers only, as with the Explore pages' search: on screen the placeholder and button say enough. */}
                                <label htmlFor={searchId} className="sr-only">
                                    {searchLabel}
                                </label>

                                <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                                    {/*
                                        Solid fill and full-opacity border, matching the Search button:
                                        a translucent fill let the gradient through, leaving the border
                                        and placeholder below AA contrast where the gradient lightens.
                                        The 2px border matches the button's gradient ring, which sits
                                        2px outside the button; -my-0.5 lines the two up side by side.
                                    */}
                                    <input
                                        id={searchId}
                                        type="search"
                                        name="q"
                                        required
                                        // Needs something besides spaces, which `required` alone lets through.
                                        pattern=".*\S.*"
                                        title="Enter a search term"
                                        placeholder="Search..."
                                        className="grow min-w-0 sm:-my-0.5 rounded-full border-2 border-primary bg-[#051C51] px-5 py-3 text-white placeholder:text-white/70 focus:border-white focus:ring-2 focus:ring-white"
                                    />

                                    <button type="submit" className={`${styles.button} appearance-none border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}>
                                        <span>Search</span>

                                        <svg className={styles['magnify-icon']} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512">
                                            <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/>
                                        </svg>
                                    </button>
                                </div>
                            </form>

                        </article>

                    </main>

                    {/*
                        As the homepage footer, but white rather than gray-300: the content here
                        is shorter, so the footer sits over the brightest part of the gradient,
                        where gray-300 drops below 4.5:1 on narrow screens.
                    */}
                    <footer className="container relative z-20 mt-16 lg:mt-24">
                        <div className="flex flex-col gap-4 md:flex-row justify-between items-center">
                            <FooterCopyrightStatement showCreditOnly={true} className="uppercase text-center md:text-left text-white" />

                            <FooterMenu className="flex flex-row flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 md:justify-end" linkClassName="text-white text-xs uppercase hover:underline" />
                        </div>
                    </footer>

                </div>

            </div>
        </>
    )
}
