'use client'

import { ReactNode } from 'react'
import AnimateHeight from 'react-animate-height'

import JumpMenu from '@/app/components/JumpMenu'
import { JumpCardItem } from './types'
import { useScrollJumpBarVisibility } from './useScrollJumpBarVisibility'

interface Props {
    items: JumpCardItem[]
    actions?: ReactNode
}

/**
 * Sticky bar that appears on scroll (and on narrow viewports) with a dropdown to
 * jump to any visualisation on the page. Self-manages its visibility via the
 * shared {@link useScrollJumpBarVisibility} hook. Shared by the grants and
 * clinical-trials visualise pages.
 */
const ScrollJumpBar = ({ items, actions }: Props) => {
    const visible = useScrollJumpBarVisibility()

    const hasLinkableItems = items.some(item => item.url)

    if (!hasLinkableItems) return null

    const className = 'sticky w-full z-20 top-0 backdrop-blur-sm bg-primary-lighter/75'

    // Before the viewport is known (the server render and first paint), CSS
    // shows the bar on narrow screens, where it's always on, so it's there from
    // the start rather than opening and pushing the page down once it loads.
    if (visible === null) {
        return (
            <div className={`${className} hidden max-lg:block`}>
                <JumpMenu items={items} actions={actions} />
            </div>
        )
    }

    return (
        <AnimateHeight
            duration={300}
            height={visible ? 'auto' : 0}
            className={className}
        >
            <JumpMenu items={items} actions={actions} />
        </AnimateHeight>
    )
}

export default ScrollJumpBar
