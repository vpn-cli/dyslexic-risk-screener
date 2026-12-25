import { describe, expect, it } from 'vitest'
import { activityOrder } from '../content/activities'
import type { ActivityId, Responses } from '../scoring/types'
import { newSession, sessionReducer, type Session, type SessionAction } from './session'
import { isSession } from './storage'

const start = '2026-12-25T10:00:00.000Z'
const now = '2026-12-25T10:07:00.000Z'
const allActivities = activityOrder.map(({ id }) => id)

const begin = (sound: Responses['sound'] = 'on') =>
  sessionReducer(newSession(start), { type: 'begin', english: 'first', sound })

const at = (activity: ActivityId, step: number): Session => ({
  ...begin(),
  place: { at: 'activity', activity, step },
})

/** What a person does on the screen of this place. */
function nextAction({ place }: Session): SessionAction {
  if (place.at !== 'activity') throw new Error(`Nothing to do at ${place.at}`)
  const { activity, step } = place
  if (step === -1) return { type: 'start-activity' }
  if (activity === 'naming') {
    return { type: 'round', roundId: step === 0 ? 'naming-1' : 'naming-2', ms: 14_000, now }
  }
  if (activity === 'reading' && step === 0) return { type: 'round', roundId: 'reading-text', ms: 60_000, now }
  return { type: 'answer', itemId: `${activity}-${step}`, answer: { choice: 'a', ms: 3_000 }, now }
}

/** Every session from the setup to the end. */
function walk(sound: Responses['sound']): Session[] {
  const sessions = [newSession(start)]
  let session = begin(sound)
  while (session.place.at === 'activity') {
    sessions.push(session)
    if (sessions.length > 100) throw new Error('The check never ends')
    session = sessionReducer(session, nextAction(session))
  }
  return [...sessions, session]
}

const introductionsIn = (sessions: readonly Session[]) =>
  sessions.flatMap(({ place }) => (place.at === 'activity' && place.step === -1 ? [place.activity] : []))

describe('the way through the check', () => {
  it.each([
    ['on', allActivities],
    ['off', allActivities.filter((id) => id !== 'listen')],
  ] as const)('with the sound %s it visits every activity once and ends', (sound, expected) => {
    const sessions = walk(sound)
    expect(introductionsIn(sessions)).toEqual(expected)
    expect(sessions.at(-1)).toMatchObject({ place: { at: 'finished' }, finishedOn: now })
  })

  it('keeps every answer and every time', () => {
    const last = walk('on').at(-1)
    const steps = activityOrder.reduce((sum, { steps: count }) => sum + count, 0)
    expect(Object.keys(last?.rounds ?? {})).toEqual(['naming-1', 'naming-2', 'reading-text'])
    expect(Object.keys(last?.answers ?? {})).toHaveLength(steps - 3)
  })

  it.each(allActivities.flatMap((id) => [[id, -1] as const, [id, 0] as const]))(
    'skipping %s at step %i goes to the next activity and keeps the answers',
    (id, step) => {
      const before = { ...at(id, step), answers: { kept: { choice: 'a', ms: 1 } } }
      const after = sessionReducer(before, { type: 'skip-activity', now })
      const next = allActivities[allActivities.indexOf(id) + 1]
      expect(after.place).toEqual(
        next ? { at: 'activity', activity: next, step: -1 } : { at: 'finished' },
      )
      expect(after.answers).toEqual(before.answers)
    },
  )

  it.each([
    [-1, -1],
    [0, 0],
    [1, 0],
    [3, 2],
  ])('back from step %i goes to step %i', (from, to) => {
    expect(sessionReducer(at('sounds', from), { type: 'back' }).place).toEqual(at('sounds', to).place)
  })

  it.each<SessionAction>([
    { type: 'start-activity' },
    { type: 'answer', itemId: 'late', answer: { choice: 'a', ms: 1 }, now: start },
    { type: 'round', roundId: 'naming-1', ms: 1, now: start },
    { type: 'skip-step', now: start },
    { type: 'skip-activity', now: start },
    { type: 'back' },
  ])('$type after the end changes nothing', (action) => {
    const finished: Session = { ...begin(), place: { at: 'finished' }, finishedOn: now }
    expect(sessionReducer(finished, action)).toEqual(finished)
  })
})

describe('isSession', () => {
  it.each(['on', 'off'] as const)('accepts every saved step of a check with the sound %s', (sound) => {
    for (const session of walk(sound)) {
      expect(isSession(JSON.parse(JSON.stringify(session)))).toBe(true)
    }
  })

  it.each<[unknown]>([[null], [undefined], [7], ['text'], [[]], [{}]])('rejects %j', (value) => {
    expect(isSession(value)).toBe(false)
  })

  const place = (part: object) => ({ place: { at: 'activity', activity: 'sounds', step: 0, ...part } })
  it.each<[string, object]>([
    ['another version', { version: 2 }],
    ['no start', { startedOn: undefined }],
    ['a wrong end', { finishedOn: 5 }],
    ['an unknown language answer', { english: 'maybe' }],
    ['an unknown sound answer', { sound: true }],
    ['answers in a list', { answers: [] }],
    ['an answer that is only text', { answers: { a: 'sip' } }],
    ['a choice that is a number', { answers: { a: { choice: 1, ms: 1 } } }],
    ['an answer without its time', { answers: { a: { choice: 'sip', ms: null } } }],
    ['a round that is text', { rounds: { 'naming-1': '14000' } }],
    ['no rounds', { rounds: null }],
    ['no place', { place: null }],
    ['an unknown place', { place: { at: 'elsewhere' } }],
    ['an unknown activity', place({ activity: 'letters' })],
    ['a step before the introduction', place({ step: -2 })],
    ['a step after the last one', place({ step: 8 })],
    ['half a step', place({ step: 0.5 })],
    ['a step that is text', place({ step: '1' })],
    ['an end without its day', { place: { at: 'finished' }, finishedOn: null }],
  ])('rejects %s', (_, damage) => {
    expect(isSession({ ...begin(), ...damage })).toBe(false)
  })
})
