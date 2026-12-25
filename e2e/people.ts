import {
  everydayItems,
  listenItems,
  madeUpItems,
  soundItems,
  type ChoiceItem,
  type EverydayItem,
} from '../src/content/activities'
import { passageItems, passageWords } from '../src/content/passage'
import { SKIPPED, UNSURE } from '../src/scoring/types'
import { newSession, type Session } from '../src/session/session'

/** How somebody goes through the check. The picks are option ids, UNSURE or SKIPPED. */
export interface Person {
  everyday: (item: EverydayItem) => string
  choice: (item: ChoiceItem) => string
  msPerAnswer: number
  namingMs: number
  readingMs: number
}

const someWrongOption = ({ options, answer }: ChoiceItem) =>
  options.find(({ id }) => id !== answer)?.id ?? UNSURE

export const allRight: Person = {
  everyday: ({ options }) => options[2].id,
  choice: ({ answer }) => answer,
  msPerAnswer: 2_500,
  namingMs: 13_000,
  readingMs: Math.round((passageWords / 230) * 60_000),
}
export const allWrong: Person = { ...allRight, choice: someWrongOption }
/** The longest result there is: everything is hard, in daily life too. */
export const allHard: Person = {
  ...allWrong,
  everyday: ({ options }) => options[0].id,
  namingMs: 40_000,
}
export const neverSure: Person = { ...allRight, everyday: () => UNSURE, choice: () => UNSURE }
export const inAHurry: Person = {
  everyday: ({ options }) => options[0].id,
  choice: ({ options }) => options[0].id,
  msPerAnswer: 100,
  namingMs: 300,
  readingMs: 300,
}
export const skipsAll: Person = { ...allRight, everyday: () => SKIPPED, choice: () => SKIPPED }

const day = '2026-12-25T10:00:00.000Z'

/** The saved check of somebody who stands at this place. */
export const sessionAt = (place: Session['place'], part: Partial<Session> = {}): Session => ({
  ...newSession(day),
  english: 'first',
  ...part,
  place,
})

/** The saved check of somebody who is through, without pressing every button. */
export function finishedBy(person: Person, part: Partial<Session> = {}): Session {
  const choices = [...soundItems, ...madeUpItems, ...listenItems, ...passageItems]
  const picks = [
    ...everydayItems.map((item) => [item.id, person.everyday(item)] as const),
    ...choices.map((item) => [item.id, person.choice(item)] as const),
  ]
  return sessionAt(
    { at: 'finished' },
    {
      finishedOn: day,
      answers: Object.fromEntries(
        picks.map(([id, choice]) => [id, { choice, ms: person.msPerAnswer }]),
      ),
      rounds: {
        'naming-1': person.namingMs,
        'naming-2': person.namingMs,
        'reading-text': person.readingMs,
      },
      ...part,
    },
  )
}
