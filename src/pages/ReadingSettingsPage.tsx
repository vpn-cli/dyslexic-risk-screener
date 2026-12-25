import { useSyncExternalStore } from 'react'
import { useSession } from '../session/SessionProvider'
import { ReadingControls } from '../settings/ReadingControls'
import { Page } from '../ui/Page'
import { ReadAloudButton } from '../ui/ReadAloudButton'
import { SourceLink } from '../ui/SourceLink'
import styles from './ReadingSettingsPage.module.css'

const sample = [
  'Ravi opens the tea stall before six. He fills the big kettle, lights the stove and wipes the bench while the street is still grey. The first customer is always the same man, who sells newspapers from a red bicycle.',
  'They talk about the rain. Then the school van comes, and three children look out at the jar of ginger biscuits. Ravi waves. By seven every glass is in use, and somebody is telling a story about a goat that got on the wrong train. Nobody is in a hurry to pay.',
] as const

const wideQuery = window.matchMedia('(min-width: 60rem)')
const subscribeToWide = (listener: () => void) => {
  wideQuery.addEventListener('change', listener)
  return () => wideQuery.removeEventListener('change', listener)
}

export function ReadingSettingsPage() {
  const { kept } = useSession()
  // On a phone half of the text is enough to judge by, and it keeps the controls close.
  const wide = useSyncExternalStore(subscribeToWide, () => wideQuery.matches)
  const shown = wide ? sample : sample.slice(0, 1)

  return (
    <Page title="Reading settings" className={styles.page}>
      <h1 tabIndex={-1}>Reading settings</h1>
      <p className={styles.intro}>
        Change how text looks until it is comfortable to read. The sample changes with you.
      </p>

      <div className={styles.columns}>
        <section className={styles.sample} aria-labelledby="sample-title">
          <h2 id="sample-title">Try it here</h2>
          {shown.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ReadAloudButton text={shown.join(' ')} />
        </section>
        <section className={styles.controls} aria-labelledby="controls-title">
          <h2 id="controls-title">Your settings</h2>
          <p>
            {kept
              ? 'Your settings are saved on this device and used on every page.'
              : 'Your settings are used on every page until you close or reload this one.'}
          </p>
          <ReadingControls />
        </section>
      </div>

      <section className={styles.research}>
        <h2>What research says</h2>
        <dl className={styles.facts}>
          <div>
            <dt>Font</dt>
            <dd>
              Special dyslexia fonts, such as OpenDyslexic, did not reliably make reading faster or
              more accurate for children (<SourceLink id="azzarello2026" />
              ). So pick the one you like.
            </dd>
          </div>
          <div>
            <dt>Space between letters</dt>
            <dd>
              Italian and French children with dyslexia read better with extra space between the
              letters (<SourceLink id="zorzi2012" />
              ). In another study, children read more slowly when the space between words did not
              grow enough with it (<SourceLink id="galliussi2020" />
              ). This app widens both together.
            </dd>
          </div>
          <div>
            <dt>Paper</dt>
            <dd>
              A review found no good reason to recommend coloured overlays or lenses for reading
              difficulties (<SourceLink id="griffiths2016" />
              ). So the paper colour is a matter of comfort.
            </dd>
          </div>
          <div>
            <dt>Text size, lines and ruler</dt>
            <dd>These are here for comfort. We make no claim that they improve reading.</dd>
          </div>
        </dl>
      </section>

      <section className={styles.research}>
        <h2>The same on other websites</h2>
        <p>
          Your browser can zoom in on any page. Many browsers also have a reader view, which shows
          the text of an article without the things around it.
        </p>
      </section>
    </Page>
  )
}
