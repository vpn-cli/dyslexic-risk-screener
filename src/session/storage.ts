import { activityOrder } from '../content/activities'
import type { Session } from './session'

export const storageKey = 'reading-check.session'

export function loadSession(): Session | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const session = upgrade(saved)
    return isSession(session) ? session : null
  } catch {
    // Storage is blocked, or somebody edited it. Starting fresh is the safe answer.
    return null
  }
}

/** False in browsers that block storage. Then the page must not promise to keep anything. */
export function canKeep(): boolean {
  try {
    localStorage.setItem(`${storageKey}.test`, '1')
    localStorage.removeItem(`${storageKey}.test`)
    return true
  } catch {
    return false
  }
}

export function saveSession(session: Session | null): void {
  try {
    if (session) localStorage.setItem(storageKey, JSON.stringify(session))
    else localStorage.removeItem(storageKey)
  } catch {
    // Without storage the check still works, it just cannot be resumed.
  }
}

/** The first version asked when people learned to read English. "Later" comes closest to this. */
const upgrade = (saved: unknown): unknown =>
  isRecord(saved) && saved.english === 'later' ? { ...saved, english: 'second' } : saved

/** Checks everything the app relies on, so an old or damaged entry can never break a screen. */
export function isSession(value: unknown): value is Session {
  if (!isRecord(value) || value.version !== 1) return false
  const { place, answers, rounds, english, sound, finishedOn } = value
  return (
    (finishedOn === null || typeof finishedOn === 'string') &&
    (english === 'first' || english === 'second' || english === 'unsaid') &&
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
