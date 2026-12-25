import { useEffect, useRef, type ReactNode } from 'react'
import { useFlow } from './flow'
import styles from './check.module.css'

/** The heading of a screen. It takes the focus when the screen appears or comes back from a pause. */
export function Heading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const paused = useFlow() === 'paused'

  useEffect(() => {
    if (paused) return
    window.scrollTo(0, 0)
    ref.current?.focus({ preventScroll: true })
  }, [paused])

  return (
    <h1 ref={ref} tabIndex={-1} className={styles.heading}>
      {children}
    </h1>
  )
}
