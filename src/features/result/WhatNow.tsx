import { useState } from 'react'
import { goTo, pages } from '../../app/router'
import type { Result } from '../../scoring/types'
import type { Session } from '../../session/session'
import { useSession } from '../../session/SessionProvider'
import { Button, ButtonLink } from '../../ui/Button'
import { Dialog } from '../../ui/Dialog'
import { Icon } from '../../ui/Icon'
import { copyText } from './copyText'
import { summaryText } from './summary'
import styles from './WhatNow.module.css'

export function WhatNow({ session, result }: { session: Session; result: Result }) {
  const { clear, kept } = useSession()
  const [copied, setCopied] = useState('')
  const [asking, setAsking] = useState(false)

  const copy = async () => {
    // Emptied first, so that a second copy is announced again.
    setCopied('')
    const worked = await copyText(summaryText(session, result, new Date()))
    setCopied(worked ? 'Copied' : 'This browser did not allow copying. You can print the page instead.')
  }

  return (
    <section className={styles.section}>
      <h2>What you can do now</h2>
      <div className={styles.parts}>
        <div className={styles.part}>
          <h3>Try the reading settings</h3>
          <p>Change the letters, the spacing and the paper. What you choose is used in the whole app.</p>
          <ButtonLink href={pages.settings}>Open reading settings</ButtonLink>
        </div>
        <div className={styles.part}>
          <h3>Take the page with you</h3>
          <p>One page with your answers and room for your own notes.</p>
          <div className={styles.actions}>
            <Button onClick={() => window.print()}>
              <Icon name="print" />
              Print one page
            </Button>
            <Button onClick={() => void copy()}>
              <Icon name="copy" />
              Copy as text
            </Button>
          </div>
          <p role="status">{copied}</p>
        </div>
        <div className={styles.part}>
          <h3>Get help</h3>
          <p>Places that know about reading and dyslexia, in India and in other countries.</p>
          <ButtonLink href={pages.help}>See who can help</ButtonLink>
        </div>
      </div>
      <div className={styles.part}>
        <p>
          {kept
            ? 'Your answers are kept only in this browser.'
            : 'Your answers are gone when you close or reload this page.'}
        </p>
        <Button look="quiet" className={styles.flush} onClick={() => setAsking(true)}>
          <Icon name="trash" />
          Delete my answers
        </Button>
      </div>

      <Dialog
        open={asking}
        title="Delete your answers?"
        closeLabel="Cancel"
        onClose={() => setAsking(false)}
      >
        <div className={styles.part}>
          <p>This deletes your answers and this result from this device. It cannot be undone.</p>
          <Button
            look="primary"
            onClick={() => {
              clear()
              goTo('home')
            }}
          >
            Delete my answers
          </Button>
        </div>
      </Dialog>
    </section>
  )
}
