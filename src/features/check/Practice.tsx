import { useEffect, useState } from 'react'
import { stopClip } from '../../audio/clips'
import { useClip } from '../../audio/useClip'
import type { ChoiceItem } from '../../content/activities'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import styles from './check.module.css'
import { useFlow } from './flow'
import { Options } from './Options'

/** One question to try out. It is the only place in the check that says how an answer went. */
export function Practice({
  item,
  because,
  withClip,
}: {
  item: ChoiceItem
  because: string
  withClip: boolean
}) {
  const [chosen, setChosen] = useState<string>()
  const { play, state } = useClip(item.clip)
  const going = useFlow() === 'going'
  const right = chosen === item.answer

  // Leaving this screen or pausing also ends the sound.
  useEffect(() => (going ? stopClip : undefined), [going])

  return (
    <section className={styles.practice}>
      <h2>Try one first</h2>
      <p>{item.prompt}</p>
      {withClip && item.clip && (
        <Button onClick={() => void play()}>
          <Icon name="sound" />
          {state === 'failed' ? 'Try the sound again' : 'Play the sound'}
        </Button>
      )}
      <p role="status" className={styles.status}>
        {state === 'failed' && 'The sound did not play.'}
      </p>
      <Options
        options={item.options}
        chosen={chosen}
        large={item.id !== 'practice-sounds'}
        onChoose={setChosen}
      />
      <div role="status" className={styles.status}>
        {chosen !== undefined && (
          <p className={styles.feedback}>
            <Icon name={right ? 'check' : 'minus'} />
            <span>
              {right ? 'Yes.' : 'Not that one.'} {because}
            </span>
          </p>
        )}
      </div>
    </section>
  )
}
