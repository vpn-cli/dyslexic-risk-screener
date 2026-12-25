import type { SourceId } from '../../content/sources'
import { naming, reading, secondLanguageReading } from '../../scoring/reference'
import type { TaskOutcome } from '../../scoring/types'
import type { GlyphName } from './Glyph'
import { namingLabels, readingLabels } from './wording'

export interface Scale {
  from: number
  to: number
  /** What stands under the two ends. */
  ends: readonly [string, string]
  you: { value: number; label: string }
  points: readonly { glyph: GlyphName; value: number; label: string }[]
  range?: { from: number; to: number; label: string }
  note: string
  sources: readonly SourceId[]
}

/** The line for a timed activity. Null when it has no time that can be used. */
export function scaleFor(task: TaskOutcome): Scale | null {
  if (task.band === null) return null
  if (task.id === 'naming' && task.averageMs !== null) {
    const usableRounds = task.doubts.includes('one-round') ? 1 : 2
    return {
      from: naming.minMs,
      to: 30_000,
      ends: [`${naming.minMs / 1000} s`, '30 s'],
      you: { value: task.averageMs, label: namingLabels.you(task.averageMs, usableRounds) },
      points: [
        { glyph: 'average', value: naming.typicalMs, label: namingLabels.typical },
        { glyph: 'dyslexia', value: naming.dyslexiaMs, label: namingLabels.dyslexia },
      ],
      note: namingLabels.note,
      sources: [naming.source],
    }
  }
  if (task.id === 'reading' && task.wordsPerMinute !== null) {
    const second = task.doubts.includes('second-language')
    return {
      from: reading.minWpm,
      to: reading.maxWpm,
      ends: [`${reading.minWpm} words`, `${reading.maxWpm} words`],
      you: { value: task.wordsPerMinute, label: readingLabels.you(task.wordsPerMinute) },
      points: [
        { glyph: 'average', value: reading.averageWpm, label: readingLabels.average },
        ...(second
          ? [
              {
                glyph: 'second' as const,
                value: secondLanguageReading.averageWpm,
                label: readingLabels.second,
              },
            ]
          : []),
      ],
      range: second
        ? undefined
        : { from: reading.mostFromWpm, to: reading.mostToWpm, label: readingLabels.most },
      note: second ? readingLabels.secondNote : readingLabels.note,
      sources: second ? [reading.source, secondLanguageReading.source] : [reading.source],
    }
  }
  return null
}

/** Place on the line from 0 to 1. Values beyond an end stand at that end. */
export const placeOn = ({ from, to }: Pick<Scale, 'from' | 'to'>, value: number): number =>
  Math.min(1, Math.max(0, (value - from) / (to - from)))

export const isBeyond = ({ from, to, you }: Scale): boolean => you.value < from || you.value > to
