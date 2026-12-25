import { activityOrder } from '../../content/activities'
import { useSession } from '../../session/SessionProvider'
import { Button } from '../../ui/Button'
import styles from './check.module.css'
import { Heading } from './Heading'
import { singlePress } from './press'

export function PauseScreen({ onCarryOn }: { onCarryOn: () => void }) {
  const { dispatch, kept } = useSession()

  const stopHere = () => {
    const now = new Date().toISOString()
    // One for each activity is always enough, and the ones after the end do nothing.
    activityOrder.forEach(() => dispatch({ type: 'skip-activity', now }))
  }

  return (
    <div className={styles.screen}>
      <Heading>Paused</Heading>
      <p>
        {kept
          ? 'Your answers are kept. You can close this page and come back.'
          : 'Leave this page open. This browser does not let it keep your answers.'}
      </p>
      <div className={styles.actions}>
        <Button look="primary" onClick={singlePress(onCarryOn)}>
          Carry on
        </Button>
        <Button look="quiet" onClick={singlePress(stopHere)}>
          Stop here and see the result
        </Button>
      </div>
    </div>
  )
}
