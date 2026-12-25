import { activityOrder } from '../content/activities'
import type { ActivityId, ItemAnswer, Responses, RoundId } from '../scoring/types'

/** `step` is -1 on an activity's introduction and counts its steps from 0. */
export type Place =
  | { at: 'setup' }
  | { at: 'activity'; activity: ActivityId; step: number }
  | { at: 'finished' }

export interface Session extends Responses {
  version: 1
  finishedOn: string | null
  place: Place
}

export type SessionAction =
  | { type: 'begin'; english: Responses['english']; sound: Responses['sound'] }
  /** Leave the introduction and show the first step. */
  | { type: 'start-activity' }
  | { type: 'answer'; itemId: string; answer: ItemAnswer; now: string }
  | { type: 'round'; roundId: RoundId; ms: number; now: string }
  /** Leave out the step on screen (a timed round or the text). */
  | { type: 'skip-step'; now: string }
  /** Leave out the rest of this activity. What was answered stays. */
  | { type: 'skip-activity'; now: string }
  /** The clips do not play. Leaves out the activity that needs them, and the result says why. */
  | { type: 'no-sound'; now: string }
  | { type: 'back' }

export const newSession = (): Session => ({
  version: 1,
  finishedOn: null,
  english: 'unsaid',
  sound: 'on',
  answers: {},
  rounds: {},
  place: { at: 'setup' },
})

export function sessionReducer(session: Session, action: SessionAction): Session {
  const { place } = session
  if (action.type === 'begin') {
    return {
      ...session,
      english: action.english,
      sound: action.sound,
      place: { at: 'activity', activity: 'everyday', step: -1 },
    }
  }
  // Everything else belongs to an activity. After the end a late press changes nothing.
  if (place.at !== 'activity') return session
  switch (action.type) {
    case 'start-activity':
      return { ...session, place: { ...place, step: 0 } }
    case 'answer':
      return forward(
        { ...session, answers: { ...session.answers, [action.itemId]: action.answer } },
        action.now,
      )
    case 'round':
      return forward(
        { ...session, rounds: { ...session.rounds, [action.roundId]: action.ms } },
        action.now,
      )
    case 'skip-step':
      return forward(session, action.now)
    case 'skip-activity':
      return nextActivity(session, action.now)
    case 'no-sound':
      return { ...nextActivity(session, action.now), sound: 'off' }
    case 'back':
      return place.step > 0
        ? { ...session, place: { ...place, step: place.step - 1 } }
        : session
  }
}

/** Without sound the listening activity is left out, and the result says so. */
export const activitiesFor = (sound: Responses['sound']) =>
  activityOrder.filter(({ id }) => sound === 'on' || id !== 'listen')

function forward(session: Session, now: string): Session {
  const { place } = session
  if (place.at !== 'activity') return session
  const steps = activityOrder.find(({ id }) => id === place.activity)?.steps ?? 0
  return place.step + 1 < steps
    ? { ...session, place: { ...place, step: place.step + 1 } }
    : nextActivity(session, now)
}

function nextActivity(session: Session, now: string): Session {
  const { place } = session
  if (place.at !== 'activity') return session
  const activities = activitiesFor(session.sound)
  const next = activities[activities.findIndex(({ id }) => id === place.activity) + 1]
  return next
    ? { ...session, place: { at: 'activity', activity: next.id, step: -1 } }
    : { ...session, place: { at: 'finished' }, finishedOn: now }
}
