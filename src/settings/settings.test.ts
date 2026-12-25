import { describe, expect, it } from 'vitest'
import { defaults, fonts, papers, parseSettings, ranges, type ReadingSettings } from './settings'

type RangeId = keyof typeof ranges
const rangeIds = Object.keys(ranges) as RangeId[]

const chosen: ReadingSettings = {
  font: 'lexend',
  size: 24,
  line: 2,
  letter: 0.06,
  measure: 50,
  paper: 'butter',
  ruler: true,
}

describe('parseSettings', () => {
  it('keeps good values', () => {
    expect(parseSettings(JSON.parse(JSON.stringify(chosen)))).toEqual(chosen)
  })

  it.each(rangeIds)('keeps %s inside its range', (id) => {
    const { min, max } = ranges[id]
    expect(parseSettings({ [id]: min - 1 })[id]).toBe(min)
    expect(parseSettings({ [id]: max + 1 })[id]).toBe(max)
  })

  it.each<[keyof ReadingSettings, unknown]>([
    ['font', 'comic'],
    ['font', 'constructor'],
    ['font', '__proto__'],
    ['font', 3],
    ['size', '24'],
    ['size', Number.NaN],
    ['size', null],
    ['line', Number.POSITIVE_INFINITY],
    ['letter', {}],
    ['measure', []],
    ['paper', 'toString'],
    ['paper', null],
    ['ruler', 'true'],
    ['ruler', 1],
  ])('replaces only %s when it is %j', (key, bad) => {
    expect(parseSettings({ ...chosen, [key]: bad })).toEqual({ ...chosen, [key]: defaults[key] })
  })

  it.each<[unknown]>([[null], [undefined], [[]], ['text'], [7], [{}]])('gives the standard settings for %j', (saved) => {
    expect(parseSettings(saved)).toEqual(defaults)
  })
})

describe('the standard settings', () => {
  it.each(rangeIds)('%s is inside its range and on a step', (id) => {
    const { min, max, step } = ranges[id]
    expect(defaults[id]).toBeGreaterThanOrEqual(min)
    expect(defaults[id]).toBeLessThanOrEqual(max)
    const steps = (defaults[id] - min) / step
    expect(steps).toBeCloseTo(Math.round(steps))
  })

  it('names a font that exists and follows the device', () => {
    expect(Object.keys(fonts)).toContain(defaults.font)
    expect(Object.keys(papers)).not.toContain('auto')
    expect(defaults.paper).toBe('auto')
  })
})
