import {
  everydayItems,
  listenItems,
  listenPractice,
  madeUpItems,
  madeUpPractice,
  soundItems,
  soundPractice,
  soundTestClip,
  type ChoiceItem,
} from '../../content/activities'
import { passageItems } from '../../content/passage'
import type { ActivityId } from '../../scoring/types'

/** What a question screen needs. It never sees which answer is right. */
export type Question = Omit<ChoiceItem, 'answer'>

const questions: Record<Exclude<ActivityId, 'naming'>, readonly Question[]> = {
  everyday: everydayItems,
  sounds: soundItems,
  madeup: madeUpItems,
  listen: listenItems,
  reading: passageItems,
}

/** The question at a step, if that step has one. In the reading activity step 0 is the text. */
export const questionAt = (activity: ActivityId, step: number): Question | undefined =>
  activity === 'naming' ? undefined : questions[activity][activity === 'reading' ? step - 1 : step]

export const allClips: readonly string[] = [
  soundTestClip,
  ...[soundPractice, ...soundItems, madeUpPractice, ...madeUpItems, listenPractice, ...listenItems].flatMap(
    ({ clip }) => clip ?? [],
  ),
]
