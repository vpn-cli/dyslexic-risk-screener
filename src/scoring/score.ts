import {
  everydayItems,
  listenItems,
  madeUpItems,
  soundItems,
  type ChoiceItem,
} from '../content/activities'
import { passageItems, passageWords } from '../content/passage'
import * as reference from './reference'
import {
  SKIPPED,
  UNSURE,
  type Band,
  type Counts,
  type Doubt,
  type EverydayOutcome,
  type Gap,
  type Mark,
  type NextStep,
  type Responses,
  type Result,
  type TaskOutcome,
} from './types'

/** Turns the answers into plain observations. Pure: the same answers always give the same result. */
export function score(responses: Responses): Result {
  const everyday = scoreEveryday(responses)
  const tasks = [
    scoreChoices('sounds', soundItems, responses),
    scoreChoices('madeup', madeUpItems, responses),
    scoreNaming(responses),
    scoreChoices('listen', listenItems, responses),
    scoreReading(responses),
  ]
  const enough = tasks.filter(({ band }) => band !== null).length >= reference.minDescribedTasks
  return { everyday, tasks, enough, next: nextStep(everyday, tasks, enough, isSecond(responses)) }
}

/**
 * What to do next. One bad activity alone never sends anyone to a specialist. Everyday
 * trouble is a good enough reason to ask for help, whatever the activities show. In a second
 * language the activities can be hard for that reason alone, so there they need such a sign.
 */
function nextStep(
  { level }: EverydayOutcome,
  tasks: readonly TaskOutcome[],
  enough: boolean,
  secondLanguage: boolean,
): NextStep {
  if (level === 'many') return 'talk'
  if (!enough) return 'not-enough'
  const hard = tasks.filter(({ band }) => band === 'hard').length
  if (hard >= 1 && level === 'some') return 'talk'
  if (hard >= 2 && !secondLanguage) return 'talk'
  // "Nothing stood out" has to be true, so one thing is enough here.
  const anyEffort = tasks.some(({ band }) => band === 'effort')
  return hard > 0 || anyEffort || level === 'some' ? 'notice' : 'nothing-stood-out'
}

function scoreEveryday({ answers }: Responses): EverydayOutcome {
  let points = 0
  let pointing = 0
  const times: number[] = []
  const strongest: string[] = []
  for (const item of everydayItems) {
    const answer = answers[item.id]
    const position = item.options.findIndex((option) => option.id === answer?.choice)
    if (!answer || position === -1) continue
    times.push(answer.ms)
    points += 2 - position
    if (position < 2) pointing += 1
    if (position === 0) strongest.push(item.id)
  }
  const { minAnswered, manyFrom, someFrom, minMedianMs } = reference.everyday
  const answered = times.length
  const share = points / (2 * answered)
  const tooFast = (median(times) ?? minMedianMs) < minMedianMs
  const level =
    tooFast || answered < minAnswered
      ? null
      : share >= manyFrom
        ? 'many'
        : share >= someFrom || strongest.length > 0
          ? 'some'
          : 'few'
  return {
    level,
    answered,
    total: everydayItems.length,
    pointing,
    tooFast,
    strongest: tooFast ? [] : strongest,
  }
}

function scoreChoices(
  id: 'sounds' | 'madeup' | 'listen',
  items: readonly ChoiceItem[],
  responses: Responses,
): TaskOutcome {
  const { marks, counts } = markItems(items, responses)
  const answered = counts.total - counts.skipped
  const medianMs = median(
    items.flatMap((item) => {
      const answer = responses.answers[item.id]
      return answer && answer.choice !== SKIPPED ? [answer.ms] : []
    }),
  )
  const doubts = languageDoubt(responses)
  if (id === 'sounds') doubts.push('sound-is-weak-in-adults')
  const base = { id, marks, counts, doubts, medianMs }

  const { minAnswered, maxUnsure, minMedianMs, wellFrom, effortFrom } = reference.accuracy
  const gap = (): Gap | null => {
    if (answered === 0) return id === 'listen' && responses.sound === 'off' ? 'no-sound' : 'not-done'
    if (answered / counts.total < minAnswered) return 'few-answers'
    if (counts.unsure / answered > maxUnsure) return 'mostly-unsure'
    if (medianMs !== null && medianMs < minMedianMs[id]) return 'too-fast'
    return null
  }
  const found = gap()
  if (found) return { ...base, gap: found, band: null }

  const band = bandFrom(counts.right / answered, wellFrom, effortFrom)
  if (counts.unsure > 0 && band !== 'well') doubts.push('unsure-counts')
  // Saying "I'm not sure" is honest. It must never be the only reason for the hardest word.
  const withoutUnsure = bandFrom(counts.right / (counts.right + counts.wrong), wellFrom, effortFrom)
  return { ...base, gap: null, band: band === 'hard' && withoutUnsure !== 'hard' ? 'effort' : band }
}

function scoreNaming(responses: Responses): TaskOutcome {
  const { minMs, maxMs, wellUpToMs, effortUpToMs } = reference.naming
  const rounds = (['naming-1', 'naming-2'] as const).map((id) => ({ id, ms: responses.rounds[id] }))
  const finished = rounds.flatMap(({ ms }) => (ms === undefined ? [] : [ms]))
  const usable = finished.filter((ms) => ms >= minMs && ms <= maxMs)
  const averageMs = usable.length ? usable.reduce((sum, ms) => sum + ms, 0) / usable.length : null

  const doubts = languageDoubt(responses)
  if (usable.length === 1) doubts.push('one-round')
  const base = {
    id: 'naming' as const,
    // Nobody hears the numbers, so "right" only means that the round was finished.
    marks: rounds.map(({ id, ms }) => ({
      itemId: id,
      mark: ms === undefined ? ('skipped' as const) : ('right' as const),
    })),
    counts: {
      total: rounds.length,
      right: finished.length,
      wrong: 0,
      unsure: 0,
      skipped: rounds.length - finished.length,
    },
    doubts,
    averageMs,
  }
  if (averageMs !== null) {
    // Faster is better here, so the lines are compared the other way round.
    const band = bandFrom(-averageMs, -wellUpToMs, -effortUpToMs)
    // We found no average for a second language, so there a slow time is never the hardest word.
    return { ...base, gap: null, band: band === 'hard' && isSecond(responses) ? 'effort' : band }
  }
  if (finished.length === 0) return { ...base, gap: 'not-done', band: null }
  return { ...base, gap: finished.some((ms) => ms > maxMs) ? 'interrupted' : 'too-fast', band: null }
}

function scoreReading(responses: Responses): TaskOutcome {
  const { marks, counts } = markItems(passageItems, responses)
  const ms = responses.rounds['reading-text']
  const wordsPerMinute = ms ? passageWords / (ms / 60_000) : null
  const base = {
    id: 'reading' as const,
    marks,
    counts,
    doubts: languageDoubt(responses),
    wordsPerMinute,
  }

  const { minWpm, maxWpm, minUnderstood } = reference.reading
  const { wellFromWpm, effortFromWpm } = isSecond(responses)
    ? reference.secondLanguageReading
    : reference.reading
  if (wordsPerMinute === null) return { ...base, gap: 'not-done', band: null }
  if (wordsPerMinute > maxWpm) return { ...base, gap: 'too-fast', band: null }
  if (wordsPerMinute < minWpm) return { ...base, gap: 'interrupted', band: null }
  if (counts.total - counts.skipped < minUnderstood) return { ...base, gap: 'few-answers', band: null }
  if (counts.right < minUnderstood) return { ...base, gap: 'few-understood', band: null }
  return { ...base, gap: null, band: bandFrom(wordsPerMinute, wellFromWpm, effortFromWpm) }
}

function markItems(items: readonly ChoiceItem[], { answers }: Responses) {
  const marks = items.map(({ id, answer }): { itemId: string; mark: Mark } => {
    const choice = answers[id]?.choice ?? SKIPPED
    if (choice === SKIPPED || choice === UNSURE) return { itemId: id, mark: choice }
    return { itemId: id, mark: choice === answer ? 'right' : 'wrong' }
  })
  const count = (wanted: Mark) => marks.filter(({ mark }) => mark === wanted).length
  const counts: Counts = {
    total: items.length,
    right: count('right'),
    wrong: count('wrong'),
    unsure: count('unsure'),
    skipped: count('skipped'),
  }
  return { marks, counts }
}

const isSecond = ({ english }: Responses): boolean => english === 'second'
const languageDoubt = (responses: Responses): Doubt[] =>
  isSecond(responses) ? ['second-language'] : []

const bandFrom = (value: number, wellFrom: number, effortFrom: number): Band =>
  value >= wellFrom ? 'well' : value >= effortFrom ? 'effort' : 'hard'

function median(values: readonly number[]): number | null {
  const sorted = [...values].sort((a, b) => a - b)
  const upper = sorted[Math.floor(sorted.length / 2)]
  const lower = sorted[Math.floor((sorted.length - 1) / 2)]
  return upper === undefined || lower === undefined ? null : (upper + lower) / 2
}
