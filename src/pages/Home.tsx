import { useState } from 'react'
import { goTo, pages } from '../app/router'
import { useSession } from '../session/SessionProvider'
import { Button, ButtonLink } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { NameLabel } from '../ui/NameLabel'
import { Page } from '../ui/Page'
import styles from './Home.module.css'

const activities = [
  ['Everyday reading', 'Six questions about reading in your own life.'],
  ['Sounds in words', 'Find rhymes, and take one sound out of a word.'],
  ['Made-up words', 'Pick the one that sounds like a real word.'],
  ['Naming numbers', 'Say rows of numbers aloud while the clock runs. Nothing is recorded.'],
  ['Hear it, spell it', 'Listen to a made-up word and pick its spelling.'],
  ['A short text', 'Read it at your own speed, then answer four questions.'],
] as const

export function Home() {
  const { session, start } = useSession()
  const [asking, setAsking] = useState(false)

  const startNow = () => {
    start()
    goTo('check')
  }
  const inProgress = session !== null && session.finishedOn === null
  const finished = session !== null && session.finishedOn !== null

  return (
    <Page title="Reading Check" className={styles.page}>
      <div className={styles.cover}>
        <div className={styles.coverInner}>
          <NameLabel
            title="Reading Check"
            rows={[
              { name: 'For', value: 'People from 16 who read English' },
              { name: 'Time', value: 'About 7 minutes, with breaks' },
              { name: 'Kept', value: 'Only on this device' },
            ]}
          />
          <div className={styles.pitch}>
            <p className={styles.lead}>
              Does reading take more out of you than it seems to take out of other people? Do six
              short activities, see what was easy and what was not, and take one plain page with
              you.
            </p>
            <div className={styles.actions}>
              {inProgress && (
                <>
                  <ButtonLink look="primary" href={pages.check}>
                    Carry on where you stopped
                  </ButtonLink>
                  <Button onClick={() => setAsking(true)}>Start again</Button>
                </>
              )}
              {finished && (
                <>
                  <ButtonLink look="primary" href={pages.result}>
                    See your result
                  </ButtonLink>
                  <Button onClick={() => setAsking(true)}>Start again</Button>
                </>
              )}
              {!session && (
                <>
                  <Button look="primary" onClick={startNow}>
                    Start the check
                  </Button>
                  <ButtonLink href={pages.settings}>Set up the text first</ButtonLink>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <section className={`${styles.section} ${styles.tall}`}>
          <h2>What you will do</h2>
          <ol className={styles.activities}>
            {activities.map(([name, text]) => (
              <li key={name}>
                <strong>{name}</strong>
                {text}
              </li>
            ))}
          </ol>
          <p>
            You can pause, skip or say “I’m not sure” at any point. Close the page and come back,
            and you are where you stopped.
          </p>
        </section>
        <section className={styles.section}>
          <h2>What you get</h2>
          <p>
            Notes on what went well and what took effort, reading settings that you can try and
            keep, and one page to print for a teacher or a specialist.
          </p>
        </section>
        <section className={styles.section}>
          <h2>What it cannot tell you</h2>
          <p>
            Whether you have dyslexia. That takes a trained person, a few hours and more than a
            screen. So there is no score here. If reading is hard for you, that alone is a good
            reason to <a href={pages.help}>ask for help</a>.
          </p>
        </section>
        <section className={styles.section}>
          <h2>Where your answers go</h2>
          <p>
            Nowhere. They are kept in this browser until you delete them. The page has no account,
            no tracking and no way to send them.
          </p>
        </section>
      </div>

      <Dialog open={asking} title="Start again?" closeLabel="Cancel" onClose={() => setAsking(false)}>
        <p>This deletes the answers that are on this device now.</p>
        <div className={styles.actions} style={{ marginTop: 'var(--space-6)' }}>
          <Button look="primary" onClick={startNow}>
            Delete them and start again
          </Button>
        </div>
      </Dialog>
    </Page>
  )
}
