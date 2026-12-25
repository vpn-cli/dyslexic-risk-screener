import type { SourceId } from '../content/sources'

/**
 * Published averages that times are shown beside, and our own lines drawn from them.
 * The lines are NOT test norms. They only decide which plain sentence is shown.
 */
export const naming = {
  digits: 36,
  /** Engelhardt et al. 2021: 43 students without dyslexia, 41 adults with dyslexia, UK. */
  typicalMs: 13_100,
  typicalSdMs: 2_500,
  dyslexiaMs: 17_110,
  /** One and two standard deviations slower than the group without dyslexia. */
  wellUpToMs: 15_600,
  effortUpToMs: 18_100,
  /** Nobody names 36 numbers aloud in 6 seconds. Over 90 seconds means something came in between. */
  minMs: 6_000,
  maxMs: 90_000,
  source: 'engelhardt2021',
} as const satisfies Reference

export const reading = {
  /** Brysbaert 2019, silent reading of English fiction by adults. Our text is a story too. */
  averageWpm: 260,
  mostFromWpm: 200,
  mostToWpm: 320,
  /** Under the usual range takes effort. Under half the average is hard. */
  wellFromWpm: 200,
  effortFromWpm: 130,
  /** Faster than this is skimming, not reading. */
  maxWpm: 450,
  /** Slower than this means something came in between. */
  minWpm: 25,
  /** Questions that must be right before the speed says anything. */
  minUnderstood: 3,
  source: 'brysbaert2019',
} as const satisfies Reference

/**
 * Lines for people who know another language better than English. Kuperman et al. 2025: 15
 * groups of students read English as a second language, and on average they reached 226 words a
 * minute where British students reached 345 (values taken from their chart). Eye trackers give
 * higher numbers than a clock does, so only the share is used: two thirds, rounded to 5 words.
 */
export const secondLanguageReading = {
  averageWpm: 173,
  wellFromWpm: 135,
  effortFromWpm: 85,
  source: 'kuperman2025',
} as const satisfies Reference

/** Our own cut-offs for activities that count right answers. */
export const accuracy = {
  wellFrom: 0.8,
  effortFrom: 0.6,
  /** Share of the items that must have an answer ("not sure" counts as one). */
  minAnswered: 0.75,
  /** With more "not sure" than this there is nothing to describe. */
  maxUnsure: 0.5,
  /**
   * A median under this is tapping, not answering. After a spoken word the clock only
   * starts when the word has ended, so a sure answer there can be much faster.
   */
  minMedianMs: { sounds: 800, madeup: 800, listen: 250 },
} as const

/**
 * Our own cut-offs for the everyday questions, as a share of the strongest possible answers.
 * One strongest answer is always enough for "some".
 */
export const everyday = {
  minAnswered: 4,
  manyFrom: 0.6,
  someFrom: 0.35,
  minMedianMs: 800,
} as const

/** Fewer described activities than this gives "not enough answers" for the whole check. */
export const minDescribedTasks = 3

type Reference = { source: SourceId } & Record<string, number | string>
