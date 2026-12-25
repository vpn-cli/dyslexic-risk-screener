import { passage } from '../../content/passage'
import { useSession } from '../../session/SessionProvider'
import { Button } from '../../ui/Button'
import styles from './check.module.css'
import { Heading } from './Heading'
import { InterruptedNote } from './InterruptedNote'
import { singlePress } from './press'
import { useTimedRound } from './useTimedRound'

/** The text, read against a clock that is not shown. Its questions come after it. */
export function ReadingText() {
  const { dispatch } = useSession()
  const { phase, begin, elapsed } = useTimedRound()

  const skip = (
    <Button
      look="quiet"
      // Without the text its questions make no sense, so they go too.
      onClick={singlePress(() =>
        dispatch({ type: 'skip-activity', now: new Date().toISOString() }),
      )}
    >
      Skip the text
    </Button>
  )

  if (phase === 'running') {
    const finish = () =>
      dispatch({
        type: 'round',
        roundId: 'reading-text',
        ms: Math.round(elapsed()),
        now: new Date().toISOString(),
      })
    return (
      <div key="running" className={styles.screen}>
        <Heading>Read at your normal speed</Heading>
        <div className={styles.passage}>
          {passage.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.actions}>
          <Button look="primary" onClick={singlePress(finish)}>
            I have read it
          </Button>
          {skip}
        </div>
      </div>
    )
  }

  return (
    <div key="ready" className={styles.screen}>
      <Heading>Ready to read?</Heading>
      {phase === 'interrupted' && <InterruptedNote what="Please read the text again from the top." />}
      <div className={styles.text}>
        <p>The clock starts when the text appears. Read it quietly, once, at your normal speed.</p>
        <p>At the end, press “I have read it”. The text will be gone when you answer.</p>
        <p>If you want other letters or more space, change the reading settings now.</p>
      </div>
      <div className={styles.actions}>
        <Button look="primary" onClick={singlePress(begin)}>
          Show the text
        </Button>
        {skip}
      </div>
    </div>
  )
}
