import type { ReactNode } from 'react'
import { goTo, pages } from '../../app/router'
import type { NextStep as NextStepId, Responses, Result } from '../../scoring/types'
import { useSession } from '../../session/SessionProvider'
import { Button, ButtonLink } from '../../ui/Button'
import styles from './NextStep.module.css'
import { SourceLink } from '../../ui/SourceLink'
import { englishLater, howSure, nextStepWords, ownLines } from './wording'

const helpLink = (
  <ButtonLink look="primary" href={pages.help}>
    Where to get help
  </ButtonLink>
)
const actions: Record<NextStepId, ReactNode> = {
  talk: helpLink,
  notice: (
    <>
      <ButtonLink look="primary" href={pages.settings}>
        Try the reading settings
      </ButtonLink>
      <ButtonLink href={pages.help}>Where to get help</ButtonLink>
    </>
  ),
  'nothing-stood-out': helpLink,
  'not-enough': <DoAgain />,
}

function DoAgain() {
  const { start } = useSession()
  return (
    <Button
      look="primary"
      onClick={() => {
        start()
        goTo('check')
      }}
    >
      Do the check again
    </Button>
  )
}

export function NextStep({ result }: { result: Result }) {
  const { heading, why, todo } = nextStepWords(result)
  return (
    <div className={styles.label}>
      <h1 tabIndex={-1}>{heading}</h1>
      <div className={styles.part}>
        <h2>Why</h2>
        {why.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </div>
      <div className={styles.part}>
        <h2>What to do</h2>
        {todo.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </div>
      <div className={styles.actions}>{actions[result.next]}</div>
    </div>
  )
}

export function HowSure({
  next,
  english,
}: {
  next: NextStepId
  english: Responses['english']
}) {
  return (
    <section className={styles.part}>
      <h2>How sure is this?</h2>
      <p>
        {howSure} {next !== 'not-enough' && ownLines}
      </p>
      {english === 'later' && (
        <p>
          {englishLater} Sources: <SourceLink id="boeve2026" /> and <SourceLink id="brysbaert2019" />.
        </p>
      )}
    </section>
  )
}
