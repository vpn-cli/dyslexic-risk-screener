import { activityOrder } from '../../content/activities'
import { useSession } from '../../session/SessionProvider'
import { Button } from '../../ui/Button'
import styles from './check.module.css'
import { Heading } from './Heading'

export function PauseScreen({ onCarryOn }: { onCarryOn: () => void }) {
  const { dispatch } = useSession()

  const stopHere = () => {
    const now = new Date().toISOString()
    // One for each activity is always enough, and the ones after the end do nothing.
    activityOrder.forEach(() => dispatch({ type: 'skip-activity', now }))
  }

  return (
    <div className={styles.screen}>
      <Heading>Paused</Heading>
      <p>Your answers are kept. You can close this page and come back.</p>
      <div className={styles.actions}>
        <Button look="primary" onClick={onCarryOn}>
          Carry on
        </Button>
        <Button look="quiet" onClick={stopHere}>
          Stop here and see the result
        </Button>
      </div>
    </div>
  )
}
