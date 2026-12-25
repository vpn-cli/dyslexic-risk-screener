import { useEffect, useRef, type ReactNode } from 'react'
import styles from './Page.module.css'

/** False until the first page is on screen, so opening the app does not move the focus. */
let hasShownAPage = false

/**
 * One page: its title in the browser tab, its landmark, and focus on its heading after
 * moving here from another page. Every page draws its own <h1 tabIndex={-1}>.
 */
export function Page({
  title,
  children,
  className,
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    document.title = title === 'Reading Check' ? title : `${title} | Reading Check`
  }, [title])

  useEffect(() => {
    if (hasShownAPage) {
      window.scrollTo(0, 0)
      ref.current?.querySelector('h1')?.focus({ preventScroll: true })
    }
    hasShownAPage = true
  }, [])

  return (
    <main id="main" ref={ref} className={[styles.page, className].filter(Boolean).join(' ')}>
      {children}
    </main>
  )
}
