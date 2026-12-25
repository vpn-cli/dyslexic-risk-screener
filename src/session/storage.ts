import { activityOrder } from '../content/activities'
import type { Session } from './session'

const key = 'reading-check.session'

export function loadSession(): Session | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    return isSession(saved) ? saved : null
  } catch {
    // Storage is blocked, or somebody edited it. Starting fresh is the safe answer.
    return null
  }
}

export function saveSession(session: Session | null): void {
  try {
    if (session) localStorage.setItem(key, JSON.stringify(session))
    else localStorage.removeItem(key)
  } catch {
    // Without storage the check still works, it just cannot be resumed.
  }
}

/** Checks everything the app relies on, so an old or damaged entry can never break a screen. */
export function isSession(value: unknown): value is Session {
  if (!isRecord(value) || value.version !== 1) return false
  const { place, answers, rounds, english, sound, startedOn, finishedOn } = value
  return (
    typeof startedOn === 'string' &&
    (finishedOn === null || typeof finishedOn === 'string') &&
    (english === 'first' || english === 'later' || english === 'unsaid') &&
    (sound === 'on' || sound === 'off') &&
    isRecord(answers) &&
    Object.values(answers).every(
      (answer) =>
        isRecord(answer) && typeof answer.choice === 'string' && typeof answer.ms === 'number',
    ) &&
    isRecord(rounds) &&
    Object.values(rounds).every((ms) => typeof ms === 'number') &&
    isRecord(place) &&
    (place.at === 'setup' ||
      (place.at === 'finished' && finishedOn !== null) ||
      (place.at === 'activity' && isActivityPlace(place)))
  )
}

const isActivityPlace = ({ activity, step }: Record<string, unknown>) =>
  typeof step === 'number' &&
  Number.isInteger(step) &&
  activityOrder.some(({ id, steps }) => id === activity && step >= -1 && step < steps)

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
