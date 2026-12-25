import type { namingRounds } from '../../content/activities'
import { useSession } from '../../session/SessionProvider'
import { Button } from '../../ui/Button'
import styles from './check.module.css'
import { Heading } from './Heading'
import { InterruptedNote } from './InterruptedNote'
import { NumberGrid } from './NumberGrid'
import { singlePress } from './press'
import { useTimedRound } from './useTimedRound'

/** Rows of numbers to say aloud. The person stops the clock, and nobody listens. */
export function NamingRound({
  round,
  isFirst,
}: {
  round: (typeof namingRounds)[number]
  isFirst: boolean
}) {
  const { dispatch } = useSession()
  const { phase, begin, elapsed } = useTimedRound()

  const skip = (
    <Button
      look="quiet"
      onClick={singlePress(() => dispatch({ type: 'skip-step', now: new Date().toISOString() }))}
    >
      Skip this round
    </Button>
  )

  if (phase === 'running') {
    return (
      <div key="running" className={styles.screen}>
        <Heading>Say the numbers aloud</Heading>
        <NumberGrid
          rows={round.rows}
          onDone={() =>
            dispatch({
              type: 'round',
              roundId: round.id,
              ms: Math.round(elapsed()),
              now: new Date().toISOString(),
            })
          }
        >
          {skip}
        </NumberGrid>
      </div>
    )
  }

  return (
    <div key="ready" className={styles.screen}>
      <Heading>{isFirst ? 'First round of numbers' : 'Second round of numbers'}</Heading>
      {phase === 'interrupted' && <InterruptedNote what="This round starts again." />}
      <div className={styles.text}>
        <p>The clock starts when the numbers appear.</p>
        <p>Say all four rows aloud, from left to right. If you slip, just go on.</p>
        <p>Press Done, the space bar or Enter after the last number.</p>
      </div>
      <div className={styles.actions}>
        <Button look="primary" onClick={singlePress(begin)}>
          Show the numbers
        </Button>
        {skip}
      </div>
    </div>
  )
}
