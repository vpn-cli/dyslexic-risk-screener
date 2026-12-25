import { describe, expect, it } from 'vitest'
import { everydayItems, madeUpItems, soundItems } from '../../content/activities'
import { passageItems, passageWords } from '../../content/passage'
import { score } from '../../scoring/score'
import {
  SKIPPED,
  UNSURE,
  type Counts,
  type Doubt,
  type Gap,
  type ItemAnswer,
  type NextStep,
  type Responses,
  type Result,
  type TaskId,
} from '../../scoring/types'
import { isBeyond, placeOn, scaleFor } from './scales'
import { summaryText } from './summary'
import * as wording from './wording'

const nextSteps = ['talk', 'notice', 'nothing-stood-out', 'not-enough'] as const satisfies readonly NextStep[]
const gaps = [
  'not-done',
  'few-answers',
  'mostly-unsure',
  'too-fast',
  'interrupted',
  'few-understood',
  'no-sound',
] as const satisfies readonly Gap[]
const doubts = [
  'second-language',
  'one-round',
  'unsure-counts',
  'sound-is-weak-in-adults',
] as const satisfies readonly Doubt[]
const taskIds = ['sounds', 'madeup', 'naming', 'listen', 'reading'] as const satisfies readonly TaskId[]

const now = new Date('2026-12-25T10:00:00Z')
const empty: Responses = { answers: {}, rounds: {}, english: 'unsaid', sound: 'on' }
const summary = (responses: Responses, result: Result = score(responses)) =>
  summaryText({ ...responses, finishedOn: now.toISOString() }, result, now)

const answerAll = (
  items: readonly { id: string }[],
  choice: (item: { id: string }) => string,
): Record<string, ItemAnswer> =>
  Object.fromEntries(items.map((item) => [item.id, { choice: choice(item), ms: 4000 }]))
const choices = [...soundItems, ...madeUpItems, ...passageItems]
const rightAnswers = Object.fromEntries(
  choices.map(({ id, answer }) => [id, { choice: answer, ms: 4000 }]),
)
const wrongAnswers = answerAll(choices, () => 'something else')
const manySigns = Object.fromEntries(
  everydayItems.map(({ id, options }) => [id, { choice: options[0].id, ms: 4000 }]),
)
const rounds = { 'naming-1': 15_000, 'naming-2': 17_000, 'reading-text': (passageWords / 210) * 60_000 }

const people: readonly Responses[] = [
  empty,
  { ...empty, sound: 'off', answers: rightAnswers, rounds, english: 'first' },
  { ...empty, answers: { ...wrongAnswers, ...manySigns }, rounds, english: 'second' },
  { ...empty, answers: answerAll(choices, () => UNSURE), rounds: { 'naming-1': 95_000 } },
  { ...empty, answers: answerAll(choices, () => SKIPPED), rounds: { 'naming-1': 2_000 } },
]

/** Every text the module exports, and what its functions return for very different people. */
const allSentences = (): string[] => {
  const strings = (value: unknown): string[] =>
    typeof value === 'string'
      ? [value]
      : typeof value === 'object' && value !== null
        ? Object.values(value).flatMap(strings)
        : []
  return [
    ...strings({ ...wording }),
    ...taskIds.flatMap((id) => gaps.map((gap) => wording.gapSentence(id, gap))),
    ...people.flatMap((person) => {
      const result = score(person)
      return nextSteps.flatMap((next) => [
        ...strings(wording.nextStepWords({ ...result, next })),
        summary(person, { ...result, next }),
      ])
    }),
  ]
}

describe('the sentences of the result', () => {
  it.each(nextSteps)('has a heading and something to do for the next step %s', (next) => {
    const words = wording.nextStepWords({ ...score(empty), next })
    expect(words.heading).not.toBe('')
    expect(words.todo.length).toBeGreaterThan(0)
  })

  it.each(gaps)('explains the gap %s for every activity', (gap) => {
    for (const id of taskIds) expect(wording.gapSentence(id, gap)).toMatch(/\.$/)
    expect(wording.gapShort[gap]).not.toBe('')
  })

  it.each(doubts)('explains the doubt %s', (doubt) => {
    expect(wording.doubtSentences[doubt]).toMatch(/\.$/)
  })

  it('never sounds like a test result', () => {
    for (const sentence of allSentences()) {
      expect(sentence).not.toMatch(/likelihood|risk|clinical|diagnos|%/i)
      expect(sentence).not.toMatch(/[—·→]|undefined|NaN|null/)
    }
  })

  it('names the reasons for talking to someone', () => {
    const { why } = wording.nextStepWords(
      score({ ...empty, answers: { ...wrongAnswers, ...manySigns }, rounds }),
    )
    expect(why.join(' ')).toContain(
      'All 6 of your everyday answers point to trouble with reading, 6 of them strongly.',
    )
    expect(why.join(' ')).toContain('“Sounds in words” and “Made-up words” were hard today.')
  })

  it('says why hard activities in a second language do not lead to a specialist', () => {
    const person = { ...empty, answers: wrongAnswers, rounds, english: 'second' as const }
    const words = wording.nextStepWords(score(person))
    expect(words.heading).toBe('Something to keep an eye on')
    expect(words.why.join(' ')).toContain(
      '“Sounds in words” and “Made-up words” were hard today. You know another language better than English, and that alone can be the reason.',
    )
  })
})

describe('countsText', () => {
  const counts = (part: Partial<Counts>): Counts => ({
    total: 8,
    right: 0,
    wrong: 0,
    unsure: 0,
    skipped: 0,
    ...part,
  })
  it.each([
    [{ right: 8 }, 'All 8 right'],
    [{ wrong: 8 }, 'None of the 8 right'],
    [{ unsure: 8 }, 'Not sure about all 8'],
    [{ skipped: 8 }, 'All 8 skipped'],
    [{ right: 6, unsure: 1, skipped: 1 }, '6 of 8 right, 1 not sure, 1 skipped'],
    [{ right: 5, wrong: 3 }, '5 of 8 right, 3 not right'],
    [{ unsure: 5, skipped: 3 }, '5 of 8 not sure, 3 skipped'],
  ])('%o reads "%s"', (part, text) => {
    expect(wording.countsText(counts(part))).toBe(text)
  })
})

describe('everydaySentence', () => {
  /** Positions of the chosen options, in the order of the questions. */
  const sentence = (...positions: readonly (0 | 1 | 2)[]) =>
    wording.everydaySentence(
      score({
        ...empty,
        answers: Object.fromEntries(
          everydayItems.slice(0, positions.length).map(({ id, options }, index) => [
            id,
            { choice: options[positions[index] ?? 2].id, ms: 4000 },
          ]),
        ),
      }).everyday,
    )

  it.each([
    [[2, 2, 2, 2, 2, 2], 'None of your 6 everyday answers points to trouble with reading.'],
    [[2, 1, 2, 2, 2, 2], '1 of your 6 everyday answers points to trouble with reading.'],
    [[2, 0, 2, 2, 2, 2], '1 of your 6 everyday answers points to trouble with reading, and strongly.'],
    [[2, 0, 0, 1, 2, 2], '3 of your 6 everyday answers point to trouble with reading, 2 of them strongly.'],
    [[1, 1, 1, 1], 'All 4 of your everyday answers point to trouble with reading.'],
    [[0, 0, 0], 'You answered 3 of the 6 questions. That is too few to describe.'],
  ] as const)('says for %j only what was answered', (positions, text) => {
    expect(sentence(...positions)).toBe(text)
  })
})

describe('summaryText', () => {
  it('shows no band when there are not enough answers', () => {
    const text = summary(empty)
    expect(text).toContain('Not enough answers to say anything.')
    expect(text).not.toMatch(/Went well|Took effort|Was hard/)
  })

  it('says when only one of two finished rounds was used', () => {
    const text = summary({ ...empty, rounds: { 'naming-1': 95_000, 'naming-2': 40_000 } })
    expect(text).toContain('Both rounds finished, one time used.')
  })

  it('has the date, every everyday answer and the note for a specialist', () => {
    const text = summary({ ...empty, answers: manySigns })
    expect(text).toContain('notes from 25 December 2026')
    for (const { prompt, options } of everydayItems) {
      expect(text).toContain(`${prompt} ${options[0].label}.`)
    }
    expect(text).toContain(wording.forSpecialist)
  })
})

describe('the time line', () => {
  const naming = (ms: number) =>
    score({ ...empty, rounds: { 'naming-1': ms, 'naming-2': ms } }).tasks.flatMap((task) => {
      const scale = task.id === 'naming' ? scaleFor(task) : null
      return scale ? [scale] : []
    })[0]

  it('puts a value beyond the end at the end and knows it', () => {
    const scale = naming(60_000)
    expect(scale && placeOn(scale, scale.you.value)).toBe(1)
    expect(scale && isBeyond(scale)).toBe(true)
  })

  it('shows the estimate for a second language only to those it is about', () => {
    const labels = (english: Responses['english']) =>
      score({ ...empty, english, answers: rightAnswers, rounds }).tasks.flatMap((task) => {
        const scale = task.id === 'reading' ? scaleFor(task) : null
        return scale ? [...scale.points.map(({ label }) => label), ...scale.sources] : []
      })
    expect(labels('first')).toEqual([wording.readingLabels.average, 'brysbaert2019'])
    expect(labels('second')).toEqual([
      wording.readingLabels.average,
      wording.readingLabels.second,
      'brysbaert2019',
      'kuperman2025',
    ])
  })

  it('has no line for a time that cannot be used', () => {
    expect(naming(2_000)).toBeUndefined()
  })
})
