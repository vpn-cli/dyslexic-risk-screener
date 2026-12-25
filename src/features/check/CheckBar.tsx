import { pages } from '../../app/router'
import type { Responses } from '../../scoring/types'
import { activitiesFor } from '../../session/session'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import { LineProgress } from '../../ui/LineProgress'
import styles from './CheckBar.module.css'
import type { OpenPlace } from './CheckFlow'

/** Takes the place of the site header during the check. */
export function CheckBar({
  place,
  sound,
  paused,
  onSettings,
  onPause,
}: {
  place: OpenPlace
  sound: Responses['sound']
  paused: boolean
  onSettings: () => void
  onPause: () => void
}) {
  const activities = activitiesFor(sound)
  const current =
    place.at === 'setup' ? -1 : activities.findIndex(({ id }) => id === place.activity)
  const step = place.at === 'setup' ? 0 : Math.max(place.step, 0)

  return (
    <header className={styles.bar}>
      <div className={styles.row}>
        <a className={styles.home} href={pages.home}>
          Reading Check
        </a>
        {!paused && (
          <div className={styles.buttons}>
            <Button look="quiet" onClick={onSettings}>
              <Icon name="text" />
              Reading settings
            </Button>
            {place.at === 'activity' && (
              <Button look="quiet" onClick={onPause}>
                <Icon name="pause" />
                Pause
              </Button>
            )}
          </div>
        )}
      </div>
      <LineProgress
        parts={activities.map(({ id, steps }, index) => ({
          id,
          steps,
          done: index < current ? steps : index === current ? step : 0,
        }))}
      />
      <div className={styles.where}>
        <p>{whereText(place, activities[current])}</p>
        <p>
          {current === -1
            ? `${activities.length} activities`
            : `Activity ${current + 1} of ${activities.length}`}
        </p>
      </div>
    </header>
  )
}

function whereText(place: OpenPlace, activity?: { title: string; steps: number }) {
  if (place.at === 'setup' || !activity) return 'Before you start'
  const { title, steps } = activity
  if (place.step === -1) return title
  // In the reading activity the text comes first, so its questions count from the step after it.
  if (place.activity === 'reading') {
    return place.step === 0 ? title : `${title}, question ${place.step} of ${steps - 1}`
  }
  return `${title}, ${place.step + 1} of ${steps}`
}
