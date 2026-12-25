/** The five activities that look at a skill, in the order people meet them. */
export type TaskId = 'sounds' | 'madeup' | 'naming' | 'listen' | 'reading'
export type ActivityId = 'everyday' | TaskId

/** One answer. `choice` is an option id, or one of the two honest ways to give none. */
export interface ItemAnswer {
  choice: string | typeof UNSURE | typeof SKIPPED
  /** Time from seeing the item to answering it, without pauses. */
  ms: number
}
export const UNSURE = 'unsure'
export const SKIPPED = 'skipped'

export type RoundId = 'naming-1' | 'naming-2' | 'reading-text'

/** Everything the scoring sees. Nothing else about the person is stored. */
export interface Responses {
  /** By item id. A missing id means the item was never answered. */
  answers: Readonly<Record<string, ItemAnswer>>
  /** Time in ms for each timed round that was finished. */
  rounds: Readonly<Partial<Record<RoundId, number>>>
  /** `second`: the person knows another language better than English. */
  english: 'first' | 'second' | 'unsaid'
  sound: 'on' | 'off'
}

export type Mark = 'right' | 'wrong' | 'unsure' | 'skipped'
export interface Counts {
  total: number
  right: number
  wrong: number
  unsure: number
  skipped: number
}

/** How an activity went. There is no number and no "risk" on purpose. */
export type Band = 'well' | 'effort' | 'hard'

/** Why there is no band. */
export type Gap =
  | 'not-done'
  | 'few-answers'
  | 'mostly-unsure'
  | 'too-fast'
  | 'interrupted'
  | 'few-understood'
  | 'no-sound'

/** Why a band should be trusted even less than usual. */
export type Doubt = 'second-language' | 'one-round' | 'unsure-counts' | 'sound-is-weak-in-adults'

interface OutcomeBase {
  marks: readonly { itemId: string; mark: Mark }[]
  counts: Counts
  doubts: readonly Doubt[]
}
type BandOrGap = { band: Band; gap: null } | { band: null; gap: Gap }

export type TaskOutcome = OutcomeBase &
  BandOrGap &
  (
    | { id: 'sounds' | 'madeup' | 'listen'; /** Median time per answer. */ medianMs: number | null }
    | { id: 'naming'; /** Average of the usable rounds. */ averageMs: number | null }
    | { id: 'reading'; wordsPerMinute: number | null }
  )

export interface EverydayOutcome {
  /** How many of the answers point to trouble with reading. Null when there is nothing to say. */
  level: 'many' | 'some' | 'few' | null
  answered: number
  total: number
  /** Answers with the strongest or the middle option. */
  pointing: number
  /** The answers came faster than the questions can be read, so there is no level. */
  tooFast: boolean
  /** Ids of the questions answered with the strongest option. */
  strongest: readonly string[]
}

export type NextStep = 'not-enough' | 'talk' | 'notice' | 'nothing-stood-out'

export interface Result {
  everyday: EverydayOutcome
  tasks: readonly TaskOutcome[]
  /** False when too few activities can be described. Then none of them gets a band on the page. */
  enough: boolean
  next: NextStep
}
