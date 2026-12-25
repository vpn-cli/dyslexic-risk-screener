import type { ReactNode } from 'react'
import styles from './Layout.module.css'
import { pages, type PageId } from './router'

const links: readonly { page: PageId; label: string }[] = [
  { page: 'settings', label: 'Reading settings' },
  { page: 'help', label: 'Get help' },
  { page: 'about', label: 'How it works' },
]

export function Layout({ page, children }: { page: PageId; children: ReactNode }) {
  // During the check there is only the task. Its own bar has the way out.
  if (page === 'check') return <div className={styles.shell}>{children}</div>

  return (
    <div className={styles.shell}>
      <a
        className={styles.skip}
        href="#main"
        onClick={(event) => {
          // The hash holds the page, so the link moves the focus itself.
          event.preventDefault()
          document.querySelector<HTMLElement>('main h1')?.focus()
        }}
      >
        Skip to the page
      </a>
      <header className={styles.head}>
        <a className={styles.brand} href={pages.home}>
          Reading Check
        </a>
        <nav className={styles.nav} aria-label="Main">
          {links.map(({ page: target, label }) => (
            <a key={target} href={pages[target]} aria-current={target === page ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      {children}
      <footer className={styles.foot}>
        <div>
          <p>Reading Check cannot tell you if you have dyslexia. Only a trained person can.</p>
          <p>Your answers stay on this device. There is no account and no tracking.</p>
        </div>
      </footer>
    </div>
  )
}
