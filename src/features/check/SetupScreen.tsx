import { useEffect, useState, type FormEvent } from 'react'
import { stopClip } from '../../audio/clips'
import { useClip } from '../../audio/useClip'
import { soundTestClip } from '../../content/activities'
import type { Responses } from '../../scoring/types'
import { useSession } from '../../session/SessionProvider'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import styles from './check.module.css'
import { Heading } from './Heading'
import { RadioGroup } from './RadioGroup'

const englishChoices = [
  { value: 'first', label: 'As a child, before or together with other languages' },
  { value: 'later', label: 'Later, after I could read another language' },
  { value: 'unsaid', label: 'I would rather not say' },
] as const
const soundChoices = [
  { value: 'on', label: 'Yes, I heard it' },
  { value: 'off', label: 'No sound, or I can’t use sound now', note: 'One activity is left out.' },
] as const

export function SetupScreen() {
  const { dispatch } = useSession()
  const [english, setEnglish] = useState<Responses['english']>()
  const [sound, setSound] = useState<Responses['sound']>()
  const [asked, setAsked] = useState(false)
  const { play, state } = useClip(soundTestClip)

  useEffect(() => stopClip, [])

  const begin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (english && sound) {
      dispatch({ type: 'begin', english, sound })
      return
    }
    setAsked(true)
    const missing = english ? 'sound' : 'english'
    event.currentTarget.querySelector<HTMLInputElement>(`input[name="${missing}"]`)?.focus()
  }

  return (
    <form className={styles.screen} onSubmit={begin} noValidate>
      <Heading>Before you start</Heading>
      <p>
        Do this alone and in a quiet place, because one activity is spoken aloud. Nothing is
        recorded.
      </p>
      <RadioGroup
        name="english"
        legend="When did you learn to read English?"
        choices={englishChoices}
        value={english}
        onChange={setEnglish}
        problem={asked && !english ? 'Please pick one of these before you start.' : undefined}
      />
      <section className={styles.text}>
        <h2>Check your sound</h2>
        <p>Press the button. You should hear a short sentence.</p>
        <div className={styles.actions}>
          <Button onClick={() => void play()}>
            <Icon name="sound" />
            {state === 'failed' ? 'Try again' : 'Play the sound'}
          </Button>
        </div>
        <p role="status" className={styles.status}>
          {state === 'failed' &&
            'The sound did not play. Try again, or pick “No sound” below and go on without it.'}
        </p>
      </section>
      <RadioGroup
        name="sound"
        legend="Did you hear it?"
        choices={soundChoices}
        value={sound}
        onChange={setSound}
        problem={
          asked && !sound ? 'Please say if you heard the sound. You can go on without it.' : undefined
        }
      />
      <Button type="submit" look="primary">
        Start
      </Button>
    </form>
  )
}
