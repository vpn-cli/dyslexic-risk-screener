import { pages } from '../../app/router'
import { namingPractice } from '../../content/activities'
import type { ActivityId, Responses } from '../../scoring/types'
import { activitiesFor } from '../../session/session'
import { useSession } from '../../session/SessionProvider'
import { Button } from '../../ui/Button'
import styles from './check.module.css'
import { Heading } from './Heading'
import { introductions } from './introductions'
import { Practice } from './Practice'
import { singlePress } from './press'

export function IntroScreen({
  activity,
  sound,
}: {
  activity: ActivityId
  sound: Responses['sound']
}) {
  const { dispatch, kept } = useSession()
  const activities = activitiesFor(sound)
  const position = activities.findIndex(({ id }) => id === activity)
  const { what, why, practice } = introductions[activity]

  return (
    <div className={styles.screen}>
      <Heading>{activities[position]?.title}</Heading>
      {position > 0 && (
        <p className={styles.soft}>
          {position} of {activities.length} activities done. This is a good moment for a break.
          {kept && ' Your place is kept.'}
        </p>
      )}
      <div className={styles.text}>
        {what.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </div>
      {practice && <Practice {...practice} withClip={sound === 'on'} />}
      {activity === 'naming' && (
        <section className={styles.practice}>
          <h2>Try a short row</h2>
          <p>Say these five numbers aloud. There is no clock yet.</p>
          <p className={styles.numbers}>{[...namingPractice].join(' ')}</p>
        </section>
      )}
      <details className={styles.why}>
        <summary>Why this one?</summary>
        <p>
          {why} The sources are on the page <a href={pages.about}>How it works</a>.
        </p>
      </details>
      <div className={styles.actions}>
        <Button look="primary" onClick={singlePress(() => dispatch({ type: 'start-activity' }))}>
          Start
        </Button>
        <Button
          look="quiet"
          onClick={singlePress(() =>
            dispatch({ type: 'skip-activity', now: new Date().toISOString() }),
          )}
        >
          Skip this activity
        </Button>
      </div>
    </div>
  )
}
