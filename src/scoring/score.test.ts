import { describe, expect, it } from 'vitest'
import {
  everydayItems,
  listenItems,
  madeUpItems,
  soundItems,
  type ChoiceItem,
} from '../content/activities'
import { passageItems, passageWords } from '../content/passage'
import { score } from './score'
import { SKIPPED, UNSURE, type ItemAnswer, type Responses, type TaskId, type TaskOutcome } from './types'

type Pick = (item: ChoiceItem, index: number) => string
type Answers = Record<string, ItemAnswer>

const right: Pick = ({ answer }) => answer
const wrong: Pick = ({ answer, options }) => options.find(({ id }) => id !== answer)?.id ?? 'wrong'
const first: Pick = ({ options }) => options[0].id
const unsure: Pick = () => UNSURE
/** The first `count` items one way, the rest another way. */
const firstFew =
  (count: number, pick: Pick, rest: Pick): Pick =>
  (item, index) =>
    (index < count ? pick : rest)(item, index)

const answer = (items: readonly ChoiceItem[], pick: Pick, ms = 3_000): Answers =>
  Object.fromEntries(items.map((item, index) => [item.id, { choice: pick(item, index), ms }]))

const choiceItems = { sounds: soundItems, madeup: madeUpItems, listen: listenItems }
type ChoiceTask = keyof typeof choiceItems
const choiceTasks = ['sounds', 'madeup', 'listen'] as const satisfies readonly ChoiceTask[]
const taskIds = ['sounds', 'madeup', 'naming', 'listen', 'reading'] as const satisfies readonly TaskId[]

const answerAll = (pick: Pick, ms?: number): Answers =>
  answer([...soundItems, ...madeUpItems, ...listenItems, ...passageItems], pick, ms)

/** Every everyday question answered with the option at this position. */
const everyday = (position: 0 | 1 | 2, ms = 3_000): Answers =>
  Object.fromEntries(everydayItems.map(({ id, options }) => [id, { choice: options[position].id, ms }]))
const noTrouble = everyday(2)

/** The slowest whole number of milliseconds that still gives this many words a minute. */
const readingMs = (wordsPerMinute: number) => Math.floor((passageWords / wordsPerMinute) * 60_000)
const goodRounds = { 'naming-1': 13_000, 'naming-2': 13_000, 'reading-text': readingMs(230) }

const nothing: Responses = { answers: {}, rounds: {}, english: 'first', sound: 'on' }
const allWell: Responses = {
  ...nothing,
  answers: { ...noTrouble, ...answerAll(right) },
  rounds: goodRounds,
}

function taskOf(responses: Responses, id: TaskId): TaskOutcome {
  const task = score(responses).tasks.find((candidate) => candidate.id === id)
  if (!task) throw new Error(`No outcome for ${id}`)
  return task
}
const bands = (responses: Responses) => score(responses).tasks.map(({ band }) => band)
const gaps = (responses: Responses) => score(responses).tasks.map(({ gap }) => gap)

describe('the whole check', () => {
  it('says nothing when nothing was answered', () => {
    const { everyday: life, tasks, next } = score(nothing)
    expect(next).toBe('not-enough')
    expect(life).toMatchObject({ level: null, answered: 0 })
    expect(tasks.map(({ id, band, gap }) => ({ id, band, gap }))).toEqual(
      taskIds.map((id) => ({ id, band: null, gap: 'not-done' })),
    )
  })

  it('finds that nothing stood out when everything is right', () => {
    expect(bands(allWell)).toEqual(['well', 'well', 'well', 'well', 'well'])
    expect(score(allWell).next).toBe('nothing-stood-out')
  })

  it('suggests to talk to someone when everything is wrong', () => {
    const responses = { ...allWell, answers: { ...noTrouble, ...answerAll(wrong) } }
    expect(bands(responses)).toEqual(['hard', 'hard', 'well', 'hard', null])
    expect(taskOf(responses, 'reading').gap).toBe('few-understood')
    expect(score(responses).next).toBe('talk')
  })

  it('never makes a band out of "not sure"', () => {
    const responses = { ...nothing, answers: answerAll(unsure) }
    expect(bands(responses)).toEqual([null, null, null, null, null])
    for (const id of choiceTasks) expect(taskOf(responses, id).gap).toBe('mostly-unsure')
    expect(score(responses).next).toBe('not-enough')
  })

  it('does not describe activities that were tapped through', () => {
    const responses = {
      ...nothing,
      answers: { ...noTrouble, ...answerAll(first, 200) },
      rounds: { 'naming-1': 200, 'naming-2': 200, 'reading-text': 200 },
    }
    expect(gaps(responses)).toEqual(taskIds.map(() => 'too-fast'))
    expect(score(responses).next).toBe('not-enough')
  })

  it('has not enough answers when the everyday questions were tapped through too', () => {
    const responses = { ...nothing, answers: { ...everyday(0, 200), ...answerAll(first, 200) } }
    expect(score(responses).next).toBe('not-enough')
  })

  it('gives the same result for the same answers and leaves them alone', () => {
    const before = structuredClone(allWell)
    const once = score(deepFreeze(allWell))
    expect(score(allWell)).toEqual(once)
    expect(allWell).toEqual(before)
  })

  it.each([
    ['nothing', nothing],
    ['everything', allWell],
  ])('holds no total score after %s', (_, responses) => {
    expect(keysOf(score(responses)).filter((key) => /score|risk|percent|likelihood/i.test(key))).toEqual([])
  })
})

describe('activities with right answers', () => {
  it.each([
    [5, 'few-answers', null],
    [6, null, 'well'],
  ])('with %i of 8 answered the gap is %s and the band %s', (count, gap, band) => {
    const answers = answer(soundItems.slice(0, count), right)
    expect(taskOf({ ...nothing, answers }, 'sounds')).toMatchObject({ gap, band })
  })

  it('counts a skipped question like one that was never reached', () => {
    const answers = answer(soundItems, firstFew(5, right, () => SKIPPED))
    const outcome = taskOf({ ...nothing, answers }, 'sounds')
    expect(outcome.gap).toBe('few-answers')
    expect(outcome.counts).toEqual({ total: 8, right: 5, wrong: 0, unsure: 0, skipped: 3 })
  })

  it.each([
    [4, 'well'],
    [3, 'effort'],
    [2, 'hard'],
  ])('%i of 5 answers right is "%s"', (count, band) => {
    const answers = answer(listenItems.slice(0, 5), firstFew(count, right, wrong))
    expect(taskOf({ ...nothing, answers }, 'listen').band).toBe(band)
  })

  it.each([
    ['half', 4, null],
    ['more than half', 5, 'mostly-unsure'],
  ])('with %s of the answers "not sure" the gap is right', (_, count, gap) => {
    const answers = answer(soundItems, firstFew(count, unsure, right))
    expect(taskOf({ ...nothing, answers }, 'sounds').gap).toBe(gap)
  })

  it('never calls an activity hard only because of "not sure"', () => {
    const honest = taskOf({ ...nothing, answers: answer(soundItems, firstFew(4, unsure, right)) }, 'sounds')
    expect(honest.band).toBe('effort')
    expect(honest.doubts).toContain('unsure-counts')

    const pick: Pick = (item, index) => (index < 4 ? unsure : index < 6 ? wrong : right)(item, index)
    expect(taskOf({ ...nothing, answers: answer(soundItems, pick) }, 'sounds').band).toBe('hard')
  })

  it.each([
    ['sounds', 799, 'too-fast'],
    ['sounds', 800, null],
    ['madeup', 799, 'too-fast'],
    ['madeup', 800, null],
    ['listen', 249, 'too-fast'],
    ['listen', 250, null],
  ] as const)('%s answered in %i ms has the gap %s', (id, ms, gap) => {
    const answers = answer(choiceItems[id], right, ms)
    expect(taskOf({ ...nothing, answers }, id).gap).toBe(gap)
  })

  it('says that the sound was off instead of "not done"', () => {
    expect(taskOf({ ...nothing, sound: 'off' }, 'listen')).toMatchObject({ gap: 'no-sound', band: null })
  })
})

describe('naming numbers', () => {
  const naming = (one: number, two?: number) =>
    taskOf({ ...nothing, rounds: { 'naming-1': one, 'naming-2': two } }, 'naming')

  it.each([
    [15_600, 'well'],
    [15_601, 'effort'],
    [18_100, 'effort'],
    [18_101, 'hard'],
  ])('%i ms in both rounds is "%s"', (ms, band) => {
    expect(naming(ms, ms)).toMatchObject({ band, averageMs: ms })
  })

  it('takes the average of both rounds', () => {
    expect(naming(14_000, 16_000)).toMatchObject({ averageMs: 15_000, band: 'well', doubts: [] })
  })

  it.each([
    ['one round was done', undefined],
    ['one round was too short', 5_999],
    ['one round was too long', 90_001],
  ])('is less sure when %s', (_, second) => {
    expect(naming(14_000, second)).toMatchObject({ averageMs: 14_000, band: 'well', doubts: ['one-round'] })
  })

  it.each([
    [5_999, 'too-fast'],
    [6_000, null],
    [90_000, null],
    [90_001, 'interrupted'],
  ])('%i ms in both rounds has the gap %s', (ms, gap) => {
    expect(naming(ms, ms).gap).toBe(gap)
  })
})

describe('the short text', () => {
  const read = (ms: number, pick: Pick = right) =>
    taskOf(
      { ...nothing, answers: answer(passageItems, pick), rounds: { 'reading-text': ms } },
      'reading',
    )

  it.each([
    ['at 200 words a minute', readingMs(200), 'well', null],
    ['just under 200', readingMs(200) + 1, 'effort', null],
    ['at 130 words a minute', readingMs(130), 'effort', null],
    ['just under 130', readingMs(130) + 1, 'hard', null],
    ['just under 450', readingMs(450) + 1, 'well', null],
    ['just over 450', readingMs(450) - 1, null, 'too-fast'],
    ['under 25', readingMs(25) + 1, null, 'interrupted'],
  ])('%s', (_, ms, band, gap) => {
    expect(read(ms)).toMatchObject({ band, gap })
  })

  it.each([
    ['two questions right', firstFew(2, right, wrong), 'few-understood'],
    ['three questions right', firstFew(3, right, wrong), null],
    ['two questions answered', firstFew(2, right, () => SKIPPED), 'few-answers'],
  ])('with %s', (_, pick, gap) => {
    expect(read(readingMs(230), pick).gap).toBe(gap)
  })
})

describe('what to do next', () => {
  const hard: Record<TaskId, Responses> = {
    sounds: { ...allWell, answers: { ...allWell.answers, ...answer(soundItems, wrong) } },
    madeup: { ...allWell, answers: { ...allWell.answers, ...answer(madeUpItems, wrong) } },
    naming: { ...allWell, rounds: { ...goodRounds, 'naming-1': 30_000, 'naming-2': 30_000 } },
    listen: { ...allWell, answers: { ...allWell.answers, ...answer(listenItems, wrong) } },
    reading: { ...allWell, rounds: { ...goodRounds, 'reading-text': readingMs(80) } },
  }

  it.each(taskIds)('does not send anyone to a specialist for %s alone', (id) => {
    expect(bands(hard[id]).filter((band) => band === 'hard')).toHaveLength(1)
    expect(score(hard[id]).next).toBe('notice')
  })

  it('takes one hard activity seriously together with everyday trouble', () => {
    const { answers, ...rest } = hard.reading
    expect(score({ ...rest, answers: { ...answers, ...everyday(1) } }).next).toBe('talk')
  })

  it('never says that nothing stood out when one activity took effort', () => {
    const responses = { ...allWell, rounds: { ...goodRounds, 'naming-1': 17_000, 'naming-2': 17_000 } }
    expect(bands(responses)).toContain('effort')
    expect(score(responses).next).toBe('notice')
  })

  it('never says that nothing stood out after one strongest everyday answer', () => {
    const [school] = everydayItems
    if (!school) throw new Error('No everyday questions')
    const strong = { [school.id]: { choice: school.options[0].id, ms: 3_000 } }
    const result = score({ ...allWell, answers: { ...allWell.answers, ...strong } })
    expect(result.everyday).toMatchObject({ level: 'some', pointing: 1, strongest: [school.id] })
    expect(result.next).toBe('notice')
  })

  it.each([
    ['no activity was done', nothing],
    ['every activity went well', allWell],
  ])('is to talk to someone when many everyday answers point to trouble and %s', (_, responses) => {
    const result = score({ ...responses, answers: { ...responses.answers, ...everyday(0) } })
    expect(result.everyday.level).toBe('many')
    expect(result.next).toBe('talk')
  })

})

describe('English as a second language', () => {
  const second = (responses: Responses): Responses => ({ ...responses, english: 'second' })
  const reading = (wordsPerMinute: number, slower = 0): Responses => ({
    ...allWell,
    rounds: { ...goodRounds, 'reading-text': readingMs(wordsPerMinute) + slower },
  })
  const wrongIn = (...ids: readonly ChoiceTask[]): Responses => ({
    ...allWell,
    answers: { ...allWell.answers, ...answer(ids.flatMap((id) => choiceItems[id]), wrong) },
  })

  it('adds a doubt to every activity', () => {
    for (const { doubts } of score(second(allWell)).tasks) expect(doubts).toContain('second-language')
    for (const { doubts } of score(allWell).tasks) expect(doubts).not.toContain('second-language')
  })

  it.each([
    [135, 0, 'well'],
    [135, 1, 'effort'],
    [85, 0, 'effort'],
    [85, 1, 'hard'],
  ])('has lower lines for reading: %i words a minute, %i ms slower, is "%s"', (speed, slower, band) => {
    expect(taskOf(second(reading(speed, slower)), 'reading').band).toBe(band)
  })

  it('does not send a normal speed for a second language to "keep an eye on it"', () => {
    expect(score(reading(170)).next).toBe('notice')
    expect(score(second(reading(170))).next).toBe('nothing-stood-out')
  })

  it('never calls a slow naming time hard', () => {
    const slow = { ...allWell, rounds: { ...goodRounds, 'naming-1': 30_000, 'naming-2': 30_000 } }
    expect(taskOf(slow, 'naming').band).toBe('hard')
    expect(taskOf(second(slow), 'naming').band).toBe('effort')
  })

  it('needs a sign from daily life before hard activities lead to a specialist', () => {
    const two = wrongIn('sounds', 'madeup')
    expect(score(two).next).toBe('talk')
    expect(score(second(two)).next).toBe('notice')
    expect(score(second({ ...two, answers: { ...two.answers, ...everyday(1) } })).next).toBe('talk')
  })

  it('takes trouble in daily life as seriously as in a first language', () => {
    expect(score(second({ ...allWell, answers: { ...allWell.answers, ...everyday(0) } })).next).toBe('talk')
  })
})

function deepFreeze<Value>(value: Value): Value {
  if (typeof value === 'object' && value !== null) {
    Object.values(value).forEach(deepFreeze)
    Object.freeze(value)
  }
  return value
}

function keysOf(value: unknown): string[] {
  if (typeof value !== 'object' || value === null) return []
  return Object.entries(value).flatMap(([key, inner]) => [key, ...keysOf(inner)])
}
