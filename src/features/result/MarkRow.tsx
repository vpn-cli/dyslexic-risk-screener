import type { CSSProperties } from 'react'
import type { Counts, Mark, TaskOutcome } from '../../scoring/types'
import { Glyph } from './Glyph'
import styles from './MarkRow.module.css'
import { countsText, markNames } from './wording'

/** The answers as marks on the two inner copybook lines, in the order they were asked. */
export function MarkRow({ marks, counts }: { marks: TaskOutcome['marks']; counts: Counts }) {
  return (
    <div
      className={styles.lines}
      style={{ '--count': marks.length } as CSSProperties}
      role="img"
      aria-label={`Your ${counts.total} answers as marks: ${countsText(counts)}`}
    >
      {marks.map(({ itemId, mark }) => (
        <Glyph key={itemId} name={mark} />
      ))}
    </div>
  )
}

const order: readonly Mark[] = ['right', 'wrong', 'unsure', 'skipped']

export function MarkKey() {
  return (
    <ul className={styles.key}>
      {order.map((mark) => (
        <li key={mark}>
          <Glyph name={mark} />
          {markNames[mark]}
        </li>
      ))}
    </ul>
  )
}
