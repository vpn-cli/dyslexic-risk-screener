import type { ReactNode } from 'react'
import { pages } from '../../app/router'
import type { NextStep as NextStepId, Responses, Result } from '../../scoring/types'
import { ButtonLink } from '../../ui/Button'
import { SourceLink } from '../../ui/SourceLink'
import { StartAgain } from '../StartAgain'
import styles from './NextStep.module.css'
import { howSure, nextStepWords, ownLines, secondLanguage } from './wording'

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
  'not-enough': <StartAgain label="Do the check again" look="primary" />,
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
  enough,
  english,
}: {
  enough: boolean
  english: Responses['english']
}) {
  return (
    <section className={styles.part}>
      <h2>How sure is this?</h2>
      <p>
        {howSure} {enough && ownLines}
      </p>
      {english === 'second' && (
        <p>
          {secondLanguage} Sources: <SourceLink id="kuperman2025" /> and <SourceLink id="boeve2026" />.
        </p>
      )}
    </section>
  )
}
