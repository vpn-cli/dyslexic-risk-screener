import { useState } from 'react'
import { activityOrder } from '../../content/activities'
import type { Responses } from '../../scoring/types'
import type { Place } from '../../session/session'
import { ReadingControls } from '../../settings/ReadingControls'
import { Dialog } from '../../ui/Dialog'
import { Page } from '../../ui/Page'
import { ActivityScreen } from './ActivityScreen'
import { CheckBar } from './CheckBar'
import styles from './check.module.css'
import { FlowContext, type Flow } from './flow'
import { PauseScreen } from './PauseScreen'
import { SetupScreen } from './SetupScreen'

export type OpenPlace = Exclude<Place, { at: 'finished' }>

export function CheckFlow({ place, sound }: { place: OpenPlace; sound: Responses['sound'] }) {
  const [flow, setFlow] = useState<Flow>('going')
  const paused = flow === 'paused'
  const title =
    place.at === 'setup'
      ? 'Before you start'
      : (activityOrder.find(({ id }) => id === place.activity)?.title ?? 'Check')

  return (
    <>
      <CheckBar
        place={place}
        sound={sound}
        paused={paused}
        onSettings={() => setFlow('settings')}
        onPause={() => setFlow('paused')}
      />
      <Page title={paused ? 'Paused' : title} className={styles.page}>
        {paused && <PauseScreen onCarryOn={() => setFlow('going')} />}
        {/* Hidden, not removed: the screen keeps its state and the time so far. */}
        <div className={styles.task} hidden={paused}>
          <FlowContext value={flow}>
            {place.at === 'setup' ? (
              <SetupScreen />
            ) : (
              <ActivityScreen
                key={`${place.activity} ${place.step}`}
                activity={place.activity}
                step={place.step}
                sound={sound}
              />
            )}
          </FlowContext>
        </div>
      </Page>
      <Dialog open={flow === 'settings'} title="Reading settings" onClose={() => setFlow('going')}>
        <ReadingControls />
      </Dialog>
    </>
  )
}
