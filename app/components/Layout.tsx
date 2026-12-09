'use client'

import mastheadStyles from '../css/components/masthead.module.css'
import '../css/components/sidebar.css'

import { useState, useEffect, ReactNode, Fragment } from 'react'
import { useSpring, animated } from '@react-spring/web'
import { AdjustmentsIcon, ShieldExclamationIcon } from '@heroicons/react/outline'

import Header from './Header'
import Footer from './Footer'
import PageTitle from './PageTitle'
import InteractiveBackground from './InteractiveBackground'
import UtilityBar from './UtilityBar'
import { SidebarStateContext } from "../helpers/filters"
import ShareButton from './ShareButton'
import { AnnouncementProps } from '../helpers/types'
import Announcement from './ContentBuilder/Common/Announcement'
import useScrollLock from '../hooks/useScrollLock'

// Markup passed in from a server component can arrive as a lazy reference
// during SSR, which `isValidElement` doesn't recognise, so the server and client
// would wrap it differently. Only plain text needs wrapping.
const isMarkup = (node: ReactNode) => typeof node === 'object' && node !== null

type Props = {
    sidebar?: {
        openContent?: ReactNode
        closedContent?: ReactNode
    }
    mastheadContent?: ReactNode
    children: ReactNode
    title?: string | ReactNode
    summary?: string | ReactNode
    showSummary?: boolean
    outbreak?: boolean
    announcements?: AnnouncementProps[]
    mastheadStyle?: string
}

const Layout = ({
    title,
    summary,
    showSummary = true,
    sidebar,
    mastheadContent,
    children,
    outbreak = false,
    announcements,
    mastheadStyle = 'visualise'
}: Props) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [showMobileNav, setShowMobileNav] = useState(false)
    const [showClosedContent, setShowClosedContent] = useState(false)

    // Whether the sidebar should start open depends on the window width, which
    // isn't known until the effect below runs. Until then, CSS opens it on wide
    // screens so the server-rendered page (and its loading skeleton) already
    // matches, rather than it opening once the page's JavaScript has loaded.
    const [sidebarResolved, setSidebarResolved] = useState(false)
    const openOnWideScreens = !sidebarResolved

    // The sidebar snaps to its starting state, and only animates once the
    // visitor opens or closes it.
    const [animateSidebar, setAnimateSidebar] = useState(false)

    useScrollLock(showMobileNav)

    const baseAnimationConfig = {
        delay: 0,
        config: { 
            duration: 200
        },
        immediate: !animateSidebar,
    }

    const transformAnimationProps = useSpring({
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        ...baseAnimationConfig,
    })

    const widthAnimationProps = useSpring({
        width: sidebarOpen ? 400 : 0,
        ...baseAnimationConfig,
    })

    const opacityAnimationProps = useSpring({
        opacity: sidebarOpen ? 1 : 0,
        delay: animateSidebar && sidebarOpen ? 200 : 0,
        config: { 
            duration: 200
        },
        immediate: !animateSidebar,
    })

    let optionalUtilityBarAttributes = null

    if (sidebar !== undefined) {
        optionalUtilityBarAttributes = {
            sidebarOpen,
            setSidebarOpen,
        }
    }
    
    useEffect(() => {
        const isDesktop = window.innerWidth >= 1280 // Tailwind CSS breakpoint for xl
        setSidebarOpen(isDesktop)
        setShowClosedContent(isDesktop)
        setSidebarResolved(true)
    }, [])

    useEffect(() => {
        if (sidebarResolved) {
            setAnimateSidebar(true)
        }
    }, [sidebarResolved])
    return (
        <>
            <div id="skiplink-container">
                <a
                    href="#content"
                    className="block bg-secondary text-center text-white w-full sr-only focus:not-sr-only focus:relative"
                >
                    <span className="flex items-center justify-center py-3 lg:py-4 container">
                        Skip to main content
                    </span>
                </a>
            </div>

            <SidebarStateContext.Provider value={{sidebarOpen}}>
                <UtilityBar
                    showMobileNav={showMobileNav}
                    setShowMobileNav={setShowMobileNav}
                    {...optionalUtilityBarAttributes}
                />

                <div className={`${sidebar && 'flex'}`}>
                    {sidebar && (
                        <animated.aside
                            className={`fixed left-0 inset-y-0 -translate-x-full z-[60] bg-secondary border-r border-primary/25 lg:relative lg:!transform-none sidebar ${openOnWideScreens ? '' : sidebarOpen ? 'open' : 'closed'}`}
                            style={transformAnimationProps}
                        >
                            <div className="sticky top-0 flex flex-col bg-gradient-to-t from-primary/25 text-white h-d-screen">
                                <div className={`
                                    hidden p-6 lg:flex gap-6 text-primary
                                    ${sidebarOpen ? 'justify-between items-center' : 'flex-col'}
                                    ${openOnWideScreens ? 'xl:flex-row xl:justify-between xl:items-center' : ''}
                                `}>
                                    <button
                                        onClick={() => setSidebarOpen(!sidebarOpen)}
                                        className="hover:text-white duration-300 transition-colors"
                                    >
                                        <span className="sr-only">Filters</span>
                                        <AdjustmentsIcon
                                            className="h-8 w-8"
                                            aria-hidden="true"
                                        />
                                    </button>

                                    <ShareButton colourClasses="bg-primary text-secondary" iconClasses="size-8"/>
                                </div>

                                {showClosedContent && !sidebarOpen && sidebar.closedContent}
                                
                                <animated.div
                                    className={`grow p-6 pb-16 lg:pb-6 lg:pt-0 max-w-[100vw] overflow-x-hidden ${
                                        sidebarOpen
                                            ? 'overflow-y-auto'
                                            : 'overflow-y-hidden'
                                    } ${openOnWideScreens ? 'xl:!w-[400px] xl:!overflow-y-auto' : ''}`}
                                    style={widthAnimationProps}
                                >
                                    <animated.div
                                        style={opacityAnimationProps}
                                        className={openOnWideScreens ? 'xl:!opacity-100' : undefined}
                                    >
                                        <div className="sidebar-open-content">
                                            {sidebar.openContent}
                                        </div>
                                    </animated.div>
                                </animated.div>
                            </div>
                        </animated.aside>
                    )}

                    <div className="w-full relative">

                        {announcements && announcements.length > 0 && (
                            <Announcement announcements={announcements}/>
                        )}
                        
                        <Header
                            className="absolute w-full left-0 z-50 lg:z-[70]"
                            showMobileNav={showMobileNav}
                            closeMobileNav={() => setShowMobileNav(false)}
                        />

                        <main id="content">
                            <article aria-labelledby="page-title">
                                <InteractiveBackground
                                    className={`relative masthead-background ${mastheadStyles.background}`}
                                >
                                    <div className={`masthead-background ${outbreak ? mastheadStyles.outbreak : mastheadStyles[mastheadStyle]}`}>
                                        <div className="h-full flex items-end pb-6 lg:pb-12">
                                            {title && (
                                                <div className="container mt-44 lg:mt-52">
                                                    <div className="flex gap-x-2 items-center">
                                                        {outbreak && (
                                                            <ShieldExclamationIcon 
                                                                className="size-10 text-brand-red-500"
                                                                aria-hidden="true"
                                                            />
                                                        )}
                                                        
                                                        {isMarkup(title) ? title : (
                                                            <PageTitle>
                                                                {title}
                                                            </PageTitle>
                                                        )}
                                                    </div>

                                                    {showSummary && (
                                                        <Fragment>
                                                            {isMarkup(summary) ? summary : (
                                                                <p className="mt-2 text-white opacity-50 lg:text-xl">
                                                                    {summary}
                                                                </p>
                                                            )}
                                                        </Fragment>
                                                    )}

                                                    {mastheadContent}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </InteractiveBackground>

                                {children}
                                
                            </article>
                        </main>

                        <Footer/>
                    </div>
                </div>
            </SidebarStateContext.Provider>
        </>
    )
}

export default Layout
