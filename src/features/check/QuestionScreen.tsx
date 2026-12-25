import { useCallback, useEffect, useState } from 'react'
import { stopClip } from '../../audio/clips'
import { useClip } from '../../audio/useClip'
import { SKIPPED, UNSURE } from '../../scoring/types'
import { useSession } from '../../session/SessionProvider'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import styles from './check.module.css'
import { useFlow } from './flow'
import { Heading } from './Heading'
import type { Question } from './items'
import { Options } from './Options'
import { singlePress } from './press'
import { useStopwatch } from './useStopwatch'

interface QuestionScreenProps {
  question: Question
  withClip: boolean
  /** The question makes no sense without its clip. */
  needsClip: boolean
  large: boolean
  canGoBack: boolean
}

/** One question. One press answers it and goes on. */
export function QuestionScreen({
  question,
  withClip,
  needsClip,
  large,
  canGoBack,
}: QuestionScreenProps) {
  const { session, dispatch } = useSession()
  const earlier = session?.answers[question.id]
  const going = useFlow() === 'going'
  const { play, state } = useClip(question.clip)
  const [heard, setHeard] = useState(false)
  const sinceShown = useStopwatch(going)
  const sinceHeard = useStopwatch(going && heard)

  const noteEnd = useCallback((end: string) => {
    if (end === 'ended') setHeard(true)
  }, [])

  // After a reload the browser refuses this until the first press. The button is there for that.
  useEffect(() => {
    if (!withClip || !going) return
    void play().then(noteEnd)
    return stopClip
  }, [withClip, going, play, noteEnd])

  const answer = (choice: string) => {
    const watch = needsClip && heard ? sinceHeard : sinceShown
    dispatch({
      type: 'answer',
      itemId: question.id,
      // A second look adds to the first. Alone it would seem far too quick.
      answer: { choice, ms: Math.round((earlier?.ms ?? 0) + watch.elapsed()) },
      now: new Date().toISOString(),
    })
  }

  const canAnswer = !needsClip || heard || state === 'playing'
  const failed = withClip && state === 'failed'

  return (
    <div className={styles.screen}>
      <Heading>{question.prompt}</Heading>
      {withClip && (
        <Button onClick={() => void play().then(noteEnd)}>
          <Icon name="sound" />
          {failed ? 'Try again' : heard || state === 'playing' ? 'Play again' : 'Play the sound'}
        </Button>
      )}
      <p role="status" className={styles.status}>
        {failed &&
          (needsClip ? 'The sound did not play.' : 'The sound did not play. You can go on without it.')}
      </p>
      {earlier && canAnswer && (
        <p className={styles.soft}>
          {earlier.choice === SKIPPED
            ? 'You skipped this one before.'
            : 'Your earlier answer is marked. Press it again to keep it, or pick another one.'}
        </p>
      )}
      {canAnswer && (
        <Options
          options={question.options}
          chosen={earlier?.choice}
          large={large}
          onChoose={answer}
        />
      )}
      <div className={styles.actions}>
        {canAnswer && (
          <Button
            aria-pressed={earlier && earlier.choice === UNSURE}
            onClick={singlePress(() => answer(UNSURE))}
          >
            {earlier?.choice === UNSURE && <Icon name="check" />}
            I’m not sure
          </Button>
        )}
        <Button look="quiet" onClick={singlePress(() => answer(SKIPPED))}>
          Skip
        </Button>
        {canGoBack && (
          <Button look="quiet" onClick={singlePress(() => dispatch({ type: 'back' }))}>
            Back
          </Button>
        )}
        {failed && needsClip && (
          <Button
            look="quiet"
            onClick={singlePress(() => dispatch({ type: 'no-sound', now: new Date().toISOString() }))}
          >
            Skip this activity
          </Button>
        )}
      </div>
    </div>
  )
}
