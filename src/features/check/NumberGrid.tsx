import { useEffect, useRef, type ReactNode } from 'react'
import { Button } from '../../ui/Button'
import checkStyles from './check.module.css'
import styles from './NumberGrid.module.css'
import { singlePress } from './press'

/** The numbers and the button that stops the clock. The button has the focus from the start. */
export function NumberGrid({
  rows,
  onDone,
  children,
}: {
  rows: readonly string[]
  onDone: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // With large text the bar and the heading can push the numbers off a small screen.
    ref.current?.scrollIntoView({ block: 'nearest' })
    ref.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [])

  return (
    <div ref={ref} className={styles.wrap}>
      <ol className={styles.grid}>
        {rows.map((row) => (
          <li key={row}>
            {[...row].map((digit, index) => (
              // The space keeps a screen reader from reading one very large number.
              <span key={index}>{`${digit} `}</span>
            ))}
          </li>
        ))}
      </ol>
      <div className={checkStyles.actions}>
        <Button
          look="primary"
          onClick={singlePress(onDone)}
          onKeyDown={(event) => {
            // Enter still held down from "Show the numbers" must not end the round.
            if (event.repeat) event.preventDefault()
          }}
        >
          Done
        </Button>
        {children}
      </div>
      <p className={checkStyles.soft}>The clock is running.</p>
    </div>
  )
}
