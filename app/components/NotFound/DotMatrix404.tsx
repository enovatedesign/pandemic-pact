'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@react-spring/web'
import {
    Particle,
    Point,
    REPEL_RADIUS,
    assignHomes,
    dotRadius,
    gridStepForWidth,
    groupByColour,
    sampleTextPoints,
    settleParticles,
    stepParticles,
} from './dot-matrix'

interface Props {
    className?: string
    text?: string
}

const FONT_WEIGHT = 800
const MAX_PIXEL_RATIO = 2
/** How long a lifted finger keeps repelling, so a quick tap still scatters the dots. */
const TOUCH_LINGER_MS = 150
/**
 * How far the canvas extends past the numerals' box, so dots pushed out of the
 * box aren't cropped. A dot can end up about REPEL_RADIUS beyond the pointer,
 * plus some overshoot, so twice that leaves room to spare.
 */
const BLEED = REPEL_RADIUS * 2

/**
 * Renders `text` (default "404") in brand-coloured dots. On load the dots fly in
 * and assemble; dots near the pointer are pushed away and spring back. With
 * reduced motion it draws the settled numerals once per size and never animates.
 *
 * `className` sizes the numerals' box. The canvas bleeds past it without
 * affecting layout: BLEED px above and below, and up to BLEED px either side but
 * never past the edge of the viewport, so it can't cause sideways scrolling
 * wherever it's used. It ignores pointer events, so the bleed never covers
 * anything clickable (the pointer is tracked on the window).
 *
 * Purely decorative: hidden from assistive tech, as the page heading carries the
 * "404" for screen readers.
 */
export default function DotMatrix404({ className = '', text = '404' }: Props) {
    const boxRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const reducedMotion = useReducedMotion()

    useEffect(() => {
        const box = boxRef.current
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d')

        // useReducedMotion is null until its layout effect has read the media
        // query. Waiting for it avoids starting an animation only to tear it down.
        if (!box || !canvas || !ctx || reducedMotion === null) return

        const animate = !reducedMotion
        let disposed = false
        let particles: Particle[] = []
        let colourGroups: Particle[][] = []
        let radius = 0
        // Canvas size, and where the numerals' box sits inside it, in CSS pixels.
        let width = 0
        let height = 0
        let boxLeft = 0
        let boxWidth = 0
        let boxHeight = 0
        // Cached, as it's read every frame; cleared on scroll, resize and rebuild.
        let canvasRect: DOMRect | null = null
        let frame = 0
        let inView = true
        let pointerClient: Point | null = null
        let pointerExpires = Infinity

        const fontFamily = getComputedStyle(canvas).fontFamily
        const fontReady = document.fonts?.load(`${FONT_WEIGHT} 100px ${fontFamily}`)
            .catch(() => undefined) ?? Promise.resolve()

        const draw = () => {
            ctx.clearRect(0, 0, width, height)

            // One path per colour keeps fillStyle changes to a handful per frame.
            for (const group of colourGroups) {
                ctx.fillStyle = group[0].colour
                ctx.beginPath()

                for (const particle of group) {
                    ctx.moveTo(particle.x + radius, particle.y)
                    ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2)
                }

                ctx.fill()
            }
        }

        /** The pointer in canvas coordinates, or null when it's out of reach of the numerals. */
        const pointerInCanvas = (): Point | null => {
            if (pointerClient && performance.now() > pointerExpires) pointerClient = null
            if (!pointerClient) return null

            canvasRect ??= canvas.getBoundingClientRect()
            const local = { x: pointerClient.x - canvasRect.left, y: pointerClient.y - canvasRect.top }

            const near = local.x > boxLeft - REPEL_RADIUS && local.x < boxLeft + boxWidth + REPEL_RADIUS
                && local.y > BLEED - REPEL_RADIUS && local.y < BLEED + boxHeight + REPEL_RADIUS

            return near ? local : null
        }

        const tick = () => {
            frame = 0

            const pointer = pointerInCanvas()
            const moving = stepParticles(particles, pointer)

            // Idle once everything has come to rest: either home, snapping the
            // last sub-pixel drift so the numerals are always crisp, or parted
            // around a pointer that has stopped moving. The next pointer move,
            // pointer end, scroll or resize wakes the loop.
            if (!moving && !pointer) settleParticles(particles)

            draw()

            // A lifted finger is still lingering: keep ticking until it expires, as
            // nothing else will wake the loop to let the parted dots spring back.
            const lingering = pointerClient !== null && pointerExpires !== Infinity

            if (moving || lingering) start()
        }

        const start = () => {
            if (!animate || disposed || frame || !inView || document.hidden) return
            frame = requestAnimationFrame(tick)
        }

        const stop = () => {
            if (frame) cancelAnimationFrame(frame)
            frame = 0
        }

        const build = () => {
            const bounds = box.getBoundingClientRect()
            boxWidth = Math.round(bounds.width)
            boxHeight = Math.round(bounds.height)

            if (boxWidth <= 0 || boxHeight <= 0) return

            // Bleed sideways only as far as the viewport allows.
            const viewportWidth = document.documentElement.clientWidth
            const previousBoxLeft = boxLeft
            boxLeft = Math.round(Math.max(0, Math.min(BLEED, bounds.left)))
            const bleedRight = Math.round(Math.max(0, Math.min(BLEED, viewportWidth - bounds.right)))

            // A change in bleed moves the canvas against the box. Move the dots with
            // it, so they stay put on screen rather than jumping sideways.
            for (const particle of particles) particle.x += boxLeft - previousBoxLeft

            width = boxLeft + boxWidth + bleedRight
            height = boxHeight + BLEED * 2

            Object.assign(canvas.style, {
                left: `${-boxLeft}px`,
                top: `${-BLEED}px`,
                width: `${width}px`,
                height: `${height}px`,
            })
            canvasRect = null

            const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO)
            canvas.width = Math.round(width * pixelRatio)
            canvas.height = Math.round(height * pixelRatio)
            ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

            // Draw the text offscreen at the box's CSS-pixel size and read back its alpha.
            const offscreen = document.createElement('canvas')
            offscreen.width = boxWidth
            offscreen.height = boxHeight
            const offscreenCtx = offscreen.getContext('2d', { willReadFrequently: true })
            if (!offscreenCtx) return

            offscreenCtx.font = `${FONT_WEIGHT} 100px ${fontFamily}`
            const sample = offscreenCtx.measureText(text)
            const ascent = sample.actualBoundingBoxAscent
            const descent = sample.actualBoundingBoxDescent
            const scale = Math.min(boxWidth * 0.94 / sample.width, boxHeight * 0.9 / (ascent + descent))

            offscreenCtx.font = `${FONT_WEIGHT} ${100 * scale}px ${fontFamily}`
            offscreenCtx.textAlign = 'center'
            offscreenCtx.textBaseline = 'alphabetic'
            offscreenCtx.fillStyle = '#000'
            offscreenCtx.fillText(text, boxWidth / 2, boxHeight / 2 + (ascent - descent) * scale / 2)

            const image = offscreenCtx.getImageData(0, 0, boxWidth, boxHeight)
            const sampled = sampleTextPoints(image.data, boxWidth, boxHeight, gridStepForWidth(boxWidth))
            const points = sampled.points.map(({ x, y }) => ({ x: x + boxLeft, y: y + BLEED }))
            radius = dotRadius(sampled.step)

            // Every dot flies in from a random spot on load; after a resize only the
            // extra dots do, while the rest glide to their new homes.
            const scatter = () => ({
                x: boxLeft + Math.random() * boxWidth,
                y: BLEED + Math.random() * boxHeight,
            })

            particles = assignHomes(particles, points, animate ? scatter : undefined)
            colourGroups = groupByColour(particles)

            if (animate) {
                start()
            } else {
                settleParticles(particles)
                draw()
            }
        }

        let resizeFrame = 0
        const scheduleBuild = () => {
            fontReady.then(() => {
                if (disposed) return
                cancelAnimationFrame(resizeFrame)
                resizeFrame = requestAnimationFrame(() => {
                    if (!disposed) build()
                })
            })
        }

        // The box's size, and (via the window) its position, set the canvas's size.
        const resizeObserver = new ResizeObserver(scheduleBuild)
        resizeObserver.observe(box)
        window.addEventListener('resize', scheduleBuild)

        // Zooming, or moving to a screen with a different pixel density, changes
        // devicePixelRatio without resizing anything. Each query matches one ratio,
        // so re-arm it for the new one after every change.
        let pixelRatioQuery: MediaQueryList | null = null
        const watchPixelRatio = () => {
            pixelRatioQuery?.removeEventListener('change', handlePixelRatioChange)
            pixelRatioQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
            pixelRatioQuery.addEventListener('change', handlePixelRatioChange)
        }
        const handlePixelRatioChange = () => {
            watchPixelRatio()
            scheduleBuild()
        }
        watchPixelRatio()

        const cleanUpLayoutWatchers = () => {
            disposed = true
            cancelAnimationFrame(resizeFrame)
            resizeObserver.disconnect()
            window.removeEventListener('resize', scheduleBuild)
            pixelRatioQuery?.removeEventListener('change', handlePixelRatioChange)
        }

        if (!animate) return cleanUpLayoutWatchers

        const intersectionObserver = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            if (inView) start()
            else stop()
        })
        intersectionObserver.observe(canvas)

        const handleVisibility = () => {
            if (document.hidden) stop()
            else start()
        }

        // Scrolling moves the canvas under a pointer that may not move at all, and
        // not every browser fires pointermove for that.
        const handleScroll = () => {
            canvasRect = null
            if (pointerClient) start()
        }

        const handlePointerMove = (event: PointerEvent) => {
            pointerClient = { x: event.clientX, y: event.clientY }
            pointerExpires = Infinity
            start()
        }

        // A lifted finger or a mouse leaving the window should let the dots settle,
        // rather than leave a hole where the pointer was last seen. A finger lingers
        // briefly first: a tap's pointerup (and the pointerleave a touch pointer
        // fires straight after it) lands before the next frame would see it.
        const handlePointerEnd = (event: PointerEvent) => {
            if (event.pointerType === 'mouse') {
                if (event.type === 'pointerleave') {
                    pointerClient = null
                    start()
                }
            } else {
                pointerExpires = performance.now() + TOUCH_LINGER_MS
                start()
            }
        }

        window.addEventListener('pointermove', handlePointerMove, { passive: true })
        window.addEventListener('pointerdown', handlePointerMove, { passive: true })
        window.addEventListener('pointerup', handlePointerEnd)
        window.addEventListener('pointercancel', handlePointerEnd)
        window.addEventListener('scroll', handleScroll, { passive: true })
        document.documentElement.addEventListener('pointerleave', handlePointerEnd)
        document.addEventListener('visibilitychange', handleVisibility)

        return () => {
            cleanUpLayoutWatchers()
            stop()
            intersectionObserver.disconnect()
            window.removeEventListener('pointermove', handlePointerMove)
            window.removeEventListener('pointerdown', handlePointerMove)
            window.removeEventListener('pointerup', handlePointerEnd)
            window.removeEventListener('pointercancel', handlePointerEnd)
            window.removeEventListener('scroll', handleScroll)
            document.documentElement.removeEventListener('pointerleave', handlePointerEnd)
            document.removeEventListener('visibilitychange', handleVisibility)
        }
    }, [reducedMotion, text])

    return (
        <div ref={boxRef} className={`relative ${className}`}>
            {/* Positioned and sized in JS (see build): the bleed depends on where the box sits. */}
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                data-testid="dot-matrix-404"
                className="absolute inset-0 block size-full pointer-events-none"
            />
        </div>
    )
}
