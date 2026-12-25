import { describe, expect, it } from 'vitest'
import * as activities from './activities'
import type { ChoiceItem } from './activities'
import * as help from './help'
import * as passage from './passage'
import * as sources from './sources'

const { everydayItems, listenItems, listenPractice, madeUpItems, madeUpPractice, namingRounds } = activities
const { soundItems, soundPractice } = activities

const groups: Record<string, readonly ChoiceItem[]> = {
  sounds: soundItems,
  madeup: madeUpItems,
  listen: listenItems,
  reading: passage.passageItems,
  practice: [soundPractice, madeUpPractice, listenPractice],
}
const choiceItems = Object.values(groups).flat()

describe('questions', () => {
  it('have ids that are used once', () => {
    const ids = [...everydayItems, ...choiceItems, ...namingRounds].map(({ id }) => id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it.each([...everydayItems, ...choiceItems].map((item) => [item.id, item.options] as const))(
    '%s has three different options',
    (_, options) => {
      expect(new Set(options.map(({ id }) => id)).size).toBe(3)
      expect(new Set(options.map(({ label }) => label)).size).toBe(3)
    },
  )

  it.each(choiceItems.map((item) => [item.id, item] as const))('%s offers its answer', (_, item) => {
    expect(item.options.map(({ id }) => id)).toContain(item.answer)
  })

  it.each(Object.entries(groups).filter(([, items]) => items.length >= 6))(
    'the right answer of %s is in every place at least once',
    (_, items) => {
      const places = items.map(({ options, answer }) => options.findIndex(({ id }) => id === answer))
      expect(new Set(places)).toEqual(new Set([0, 1, 2]))
    },
  )
})

describe.each(namingRounds)('$id', (round) => {
  const rows: readonly string[] = round.rows
  const digits = rows.join('')

  it('has 4 rows of 9 numbers', () => {
    expect(rows.map((row) => row.length)).toEqual([9, 9, 9, 9])
    expect(digits).toMatch(/^\d+$/)
  })

  it('never has the same number twice in a row', () => {
    expect(digits).not.toMatch(/(\d)\1/)
  })

  it('has every number equally often', () => {
    const counts = [...new Set(digits)].map((digit) => digits.split(digit).length - 1)
    expect(new Set(counts).size).toBe(1)
  })
})

describe('links', () => {
  const links = [...Object.values(sources.sources), ...help.helpEntries]

  it.each(links.map(({ id, url, checked }) => [id, url, checked] as const))(
    '%s is https and has the day it was checked',
    (_, url, checked) => {
      expect(new URL(url).protocol).toBe('https:')
      expect(checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(checked))).toBe(false)
    },
  )

  it('the source about who can assess is https', () => {
    expect(new URL(help.whoCanAssessSource.url).protocol).toBe('https:')
  })
})

describe('the words people see', () => {
  const neverShown = new Set(['id', 'url', 'clip', 'answer', 'checked', 'region'])
  const strings = (value: unknown): string[] => {
    if (typeof value === 'string') return [value]
    if (typeof value !== 'object' || value === null) return []
    return Object.entries(value).flatMap(([key, inner]) => (neverShown.has(key) ? [] : strings(inner)))
  }

  it.each([
    ['activities', { ...activities }],
    ['passage', { ...passage }],
    ['help', { ...help }],
    ['sources', { ...sources }],
  ])('%s has no em dash, no emoji and no word of a doctor', (_, content) => {
    const shown = strings(content)
    expect(shown.length).toBeGreaterThan(0)
    const unwanted = /—|\p{Extended_Pictographic}|likelihood|clinical(?! or rehabilitation psychologist)|diagnosis|disorder|suffer/iu
    expect(shown.filter((text) => unwanted.test(text))).toEqual([])
  })
})
