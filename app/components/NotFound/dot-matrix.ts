/**
 * Pure sampling and physics for the dot-matrix "404" (see DotMatrix404.tsx).
 *
 * Kept free of DOM and React so it can be unit tested under `node --test`
 * (scripts/tests/dot-matrix.test.ts). The constants came from the prototype the
 * concept was signed off on; change them together, they were tuned as a set.
 */

export interface Point {
    x: number
    y: number
}

export interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    homeX: number
    homeY: number
    colour: string
}

/** Grid spacing, in CSS pixels, between sampled dots. */
export const DOT_STEP = 9
/** Tighter grid for narrow canvases, so the numerals keep enough dots to read. */
export const DOT_STEP_NARROW = 7
export const NARROW_WIDTH = 500
/** Dot radius as a fraction of the grid step. */
export const DOT_RADIUS_RATIO = 0.3
/** Upper bound on dots, to keep each frame cheap on large screens. */
export const MAX_PARTICLES = 2500

export const REPEL_RADIUS = 70
export const REPEL_STRENGTH = 6
export const SPRING = 0.03
export const DAMPING = 0.86

/** Below this, in px per frame and px from home, a dot counts as at rest. */
export const SETTLE_THRESHOLD = 0.05

/**
 * Brand colours as data points: mostly teal, occasionally green, orange or red.
 * Hard-coded rather than read from app/helpers/colours.ts, which would pull the
 * whole resolved Tailwind config into this client bundle. Values match
 * tailwind.config.js `brand.*`.
 */
export const DOT_PALETTE: { colour: string; weight: number }[] = [
    { colour: '#79CCCB', weight: 0.6 }, // brand.teal
    { colour: '#9FDADA', weight: 0.26 }, // brand.teal.300
    { colour: '#AFD46C', weight: 0.07 }, // brand.green
    { colour: '#F4793B', weight: 0.04 }, // brand.orange
    { colour: '#A83248', weight: 0.03 }, // brand.red
]

export function gridStepForWidth(width: number): number {
    return width < NARROW_WIDTH ? DOT_STEP_NARROW : DOT_STEP
}

export function dotRadius(step: number): number {
    return step * DOT_RADIUS_RATIO
}

/** Picks a palette colour by weight; `random` is injectable for tests. */
export function pickColour(random: () => number = Math.random): string {
    const total = DOT_PALETTE.reduce((sum, entry) => sum + entry.weight, 0)
    let roll = random() * total

    for (const entry of DOT_PALETTE) {
        roll -= entry.weight
        if (roll < 0) return entry.colour
    }

    return DOT_PALETTE[0].colour
}

/**
 * Samples an RGBA buffer (as from getImageData) on a square grid, returning the
 * centre of every cell whose pixel is opaque enough.
 */
export function sampleAlphaGrid(
    data: ArrayLike<number>,
    width: number,
    height: number,
    step: number,
    alphaThreshold = 128,
): Point[] {
    const points: Point[] = []
    const offset = step / 2

    for (let y = offset; y < height; y += step) {
        for (let x = offset; x < width; x += step) {
            const index = (Math.floor(y) * width + Math.floor(x)) * 4 + 3

            if (data[index] >= alphaThreshold) {
                points.push({ x, y })
            }
        }
    }

    return points
}

/**
 * Samples at `step`, widening the grid until the dot count fits `maxPoints`.
 * Dot count scales with 1/step², so each retry jumps straight to the estimate.
 */
export function sampleTextPoints(
    data: ArrayLike<number>,
    width: number,
    height: number,
    step: number,
    maxPoints = MAX_PARTICLES,
): { points: Point[]; step: number } {
    let currentStep = step
    let points = sampleAlphaGrid(data, width, height, currentStep)

    while (points.length > maxPoints) {
        const estimate = currentStep * Math.sqrt(points.length / maxPoints)
        currentStep = Math.max(currentStep + 1, Math.ceil(estimate))
        points = sampleAlphaGrid(data, width, height, currentStep)
    }

    return { points, step: currentStep }
}

/**
 * Gives `points` a particle each. Existing particles are reused in order and only
 * have their home moved, so a resize morphs the dots rather than resetting them.
 * New particles start at `spawn()` (their home when omitted).
 */
export function assignHomes(
    existing: Particle[],
    points: Point[],
    spawn?: (home: Point) => Point,
    random: () => number = Math.random,
): Particle[] {
    return points.map((home, index) => {
        const reused = existing[index]

        if (reused) {
            return { ...reused, homeX: home.x, homeY: home.y }
        }

        const start = spawn ? spawn(home) : home

        return {
            x: start.x,
            y: start.y,
            vx: 0,
            vy: 0,
            homeX: home.x,
            homeY: home.y,
            colour: pickColour(random),
        }
    })
}

/**
 * Groups particles by colour, so drawing can fill each colour as one path. A
 * particle's colour never changes, so this only needs redoing when the particles
 * themselves are replaced.
 */
export function groupByColour(particles: Particle[]): Particle[][] {
    const groups = new Map<string, Particle[]>()

    for (const particle of particles) {
        const group = groups.get(particle.colour)
        if (group) group.push(particle)
        else groups.set(particle.colour, [particle])
    }

    return [...groups.values()]
}

/** Puts every particle at rest on its home. */
export function settleParticles(particles: Particle[]): void {
    for (const particle of particles) {
        particle.x = particle.homeX
        particle.y = particle.homeY
        particle.vx = 0
        particle.vy = 0
    }
}

/**
 * Advances every particle one frame, in place: pushed away from the pointer
 * within REPEL_RADIUS, sprung towards home, then damped.
 *
 * Returns true while anything is still moving, so the caller can stop its
 * animation loop once the dots have settled: every dot back home, except those
 * whose home is inside the pointer's repel radius. Those can't get home while
 * the pointer stays, so they count as settled once they come to rest beside it,
 * and a mouse resting over the canvas doesn't keep the loop spinning.
 *
 * Only those dots are exempt. The spring is underdamped, so a dot that was merely
 * brushed passes through moments of near-zero velocity on its way home; counting
 * its distance from home keeps the loop going until it actually arrives.
 */
export function stepParticles(particles: Particle[], pointer: Point | null): boolean {
    let moving = false

    for (const particle of particles) {
        if (pointer) {
            const dx = particle.x - pointer.x
            const dy = particle.y - pointer.y
            const distance = Math.hypot(dx, dy)

            if (distance > 0 && distance < REPEL_RADIUS) {
                const force = (REPEL_RADIUS - distance) / REPEL_RADIUS * REPEL_STRENGTH
                particle.vx += dx / distance * force
                particle.vy += dy / distance * force
            }
        }

        particle.vx = (particle.vx + (particle.homeX - particle.x) * SPRING) * DAMPING
        particle.vy = (particle.vy + (particle.homeY - particle.y) * SPRING) * DAMPING
        particle.x += particle.vx
        particle.y += particle.vy

        const heldByPointer = pointer !== null
            && Math.hypot(particle.homeX - pointer.x, particle.homeY - pointer.y) < REPEL_RADIUS

        if (
            Math.abs(particle.vx) > SETTLE_THRESHOLD ||
            Math.abs(particle.vy) > SETTLE_THRESHOLD ||
            (!heldByPointer && (
                Math.abs(particle.homeX - particle.x) > SETTLE_THRESHOLD ||
                Math.abs(particle.homeY - particle.y) > SETTLE_THRESHOLD
            ))
        ) {
            moving = true
        }
    }

    return moving
}
