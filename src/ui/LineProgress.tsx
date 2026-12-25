import type { CSSProperties } from 'react'
import styles from './LineProgress.module.css'

/** One part for each activity, as wide as its number of steps. The text beside it says the same. */
export function LineProgress({ parts }: { parts: readonly { id: string; steps: number; done: number }[] }) {
  return (
    <div className={styles.progress} aria-hidden="true">
      {parts.map(({ id, steps, done }) => (
        <div
          key={id}
          className={styles.part}
          style={{ '--steps': steps, '--done': done / steps } as CSSProperties}
        />
      ))}
    </div>
  )
}
