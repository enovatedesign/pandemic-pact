import test from 'node:test'
import assert from 'node:assert/strict'
import {
    DOT_PALETTE,
    DOT_STEP,
    DOT_STEP_NARROW,
    REPEL_RADIUS,
    assignHomes,
    gridStepForWidth,
    groupByColour,
    pickColour,
    sampleAlphaGrid,
    sampleTextPoints,
    settleParticles,
    stepParticles,
    type Particle,
} from '../../app/components/NotFound/dot-matrix'

// The 404 page's dot-matrix numerals (app/components/NotFound/DotMatrix404.tsx).
// The canvas itself is only checked by the e2e spec; these cover the sampling and
// physics it delegates to.

/** An RGBA buffer, transparent except for an opaque rectangle. */
const imageWithRect = (width: number, height: number, rect: { x: number, y: number, w: number, h: number }) => {
    const data = new Uint8ClampedArray(width * height * 4)

    for (let y = rect.y; y < rect.y + rect.h; y++) {
        for (let x = rect.x; x < rect.x + rect.w; x++) {
            data[(y * width + x) * 4 + 3] = 255
        }
    }

    return data
}

const particleAt = (x: number, y: number, homeX = x, homeY = y): Particle => ({
    x, y, vx: 0, vy: 0, homeX, homeY, colour: '#79CCCB',
})

test('uses the tighter grid below 500px wide', () => {
    assert.equal(gridStepForWidth(499), DOT_STEP_NARROW)
    assert.equal(gridStepForWidth(500), DOT_STEP)
})

test('samples only the opaque cells, at cell centres', () => {
    const data = imageWithRect(40, 40, { x: 0, y: 0, w: 20, h: 10 })
    const points = sampleAlphaGrid(data, 40, 40, 10)

    assert.deepEqual(points, [{ x: 5, y: 5 }, { x: 15, y: 5 }])
})

test('returns no points for a blank image', () => {
    assert.deepEqual(sampleAlphaGrid(new Uint8ClampedArray(20 * 20 * 4), 20, 20, 5), [])
})

test('widens the grid until the dot count fits the cap', () => {
    const data = imageWithRect(200, 200, { x: 0, y: 0, w: 200, h: 200 })
    const { points, step } = sampleTextPoints(data, 200, 200, 4, 100)

    assert.ok(points.length <= 100, `expected at most 100 points, got ${points.length}`)
    assert.ok(step > 4)
})

test('keeps the requested step when already under the cap', () => {
    const data = imageWithRect(100, 100, { x: 0, y: 0, w: 100, h: 100 })
    const { points, step } = sampleTextPoints(data, 100, 100, 10, 2500)

    assert.equal(step, 10)
    assert.equal(points.length, 100)
})

test('picks colours by weight from the brand palette', () => {
    assert.equal(pickColour(() => 0), DOT_PALETTE[0].colour)
    assert.equal(pickColour(() => 0.999), DOT_PALETTE[DOT_PALETTE.length - 1].colour)
})

test('reuses existing particles on rebuild so the dots morph', () => {
    const existing = [{ ...particleAt(1, 2), colour: '#AFD46C' }]
    const next = assignHomes(existing, [{ x: 10, y: 20 }, { x: 30, y: 40 }], () => ({ x: 0, y: 0 }))

    assert.equal(next.length, 2)
    // Reused: keeps its position and colour, gains a new home.
    assert.deepEqual(next[0], { ...existing[0], homeX: 10, homeY: 20 })
    // New: starts where spawn says, heading home.
    assert.equal(next[1].x, 0)
    assert.equal(next[1].homeX, 30)
})

test('drops surplus particles when there are fewer points', () => {
    const existing = [particleAt(0, 0), particleAt(1, 1), particleAt(2, 2)]

    assert.equal(assignHomes(existing, [{ x: 5, y: 5 }]).length, 1)
})

test('new particles start on their home when there is no spawn', () => {
    const [particle] = assignHomes([], [{ x: 7, y: 8 }])

    assert.equal(particle.x, 7)
    assert.equal(particle.y, 8)
})

test('a particle at home with no pointer stays put and reports settled', () => {
    const particle = particleAt(10, 10)

    assert.equal(stepParticles([particle], null), false)
    assert.equal(particle.x, 10)
})

test('the pointer pushes nearby particles away', () => {
    const particle = particleAt(10, 0)
    const moving = stepParticles([particle], { x: 0, y: 0 })

    assert.equal(moving, true)
    assert.ok(particle.x > 10, 'expected the particle to move away from the pointer')
    assert.equal(particle.y, 0)
})

test('the pointer leaves particles outside the repel radius alone', () => {
    const particle = particleAt(REPEL_RADIUS + 1, 0)

    stepParticles([particle], { x: 0, y: 0 })
    assert.equal(particle.x, REPEL_RADIUS + 1)
})

test('a displaced particle springs back and settles at home', () => {
    const particle = particleAt(100, 50, 0, 0)
    let frames = 0

    while (stepParticles([particle], null) && frames < 1000) frames++

    assert.ok(frames < 1000, 'expected the particle to settle')
    assert.ok(Math.abs(particle.x) < 0.1 && Math.abs(particle.y) < 0.1)
})

test('particles parted around a resting pointer settle without going home', () => {
    const particle = particleAt(10, 0)
    const pointer = { x: 0, y: 0 }
    let frames = 0

    while (stepParticles([particle], pointer) && frames < 1000) frames++

    assert.ok(frames < 1000, 'expected the particle to come to rest beside the pointer')
    assert.ok(particle.x > 10, 'expected the particle to stay pushed away')
})

test('a particle held away from home by the pointer starts moving once it goes', () => {
    const particle = particleAt(10, 0)

    for (let frame = 0; frame < 1000 && stepParticles([particle], { x: 0, y: 0 }); frame++) {
        // Let it come to rest beside the pointer.
    }

    assert.equal(stepParticles([particle], null), true)
})

test('brushed particles still go home while the pointer rests elsewhere', () => {
    // A row of dots pushed by the pointer for a few frames, then the pointer comes
    // to rest out of reach. The underdamped spring passes through near-zero
    // velocity on the way home; the loop must not idle there with dots off home.
    const particles = Array.from({ length: 6 }, (_, index) => particleAt(100 + index * 9, 100))

    for (let frame = 0; frame < 6; frame++) stepParticles(particles, { x: 120, y: 105 })

    const resting = { x: 270, y: 105 }
    let frames = 0
    while (stepParticles(particles, resting) && frames < 5000) frames++

    assert.ok(frames < 5000, 'expected the particles to settle')

    for (const particle of particles) {
        assert.ok(
            Math.hypot(particle.x - particle.homeX, particle.y - particle.homeY) <= 0.1,
            `expected the particle homed at ${particle.homeX} to be back home`,
        )
    }
})

test('groupByColour puts each colour in one group', () => {
    const teal = particleAt(0, 0)
    const orange = { ...particleAt(1, 1), colour: '#F4793B' }
    const groups = groupByColour([teal, orange, teal])

    assert.equal(groups.length, 2)
    assert.deepEqual(groups.map(group => group.length).sort(), [1, 2])
})

test('settleParticles puts every particle at rest on its home', () => {
    const particles = [{ ...particleAt(5, 5, 1, 2), vx: 3, vy: -1 }]

    settleParticles(particles)
    assert.deepEqual(particles[0], particleAt(1, 2))
})
