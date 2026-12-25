import type { ReactNode } from 'react'
import type { Doubt, EverydayOutcome, Responses, TaskOutcome } from '../../scoring/types'
import styles from './ActivityRow.module.css'
import { MarkRow } from './MarkRow'
import { scaleFor } from './scales'
import { SourceLink } from '../../ui/SourceLink'
import { TimeScale } from './TimeScale'
import {
  activityName,
  bandWords,
  doneText,
  doubtSentences,
  doubtsToShow,
  everydayAnswers,
  everydaySentence,
  gapSentence,
  timeText,
  tooFewActivities,
} from './wording'

function Row({ name, band, children }: { name: string; band?: string; children: ReactNode }) {
  return (
    <li className={styles.row}>
      <div className={styles.name}>
        <h3>{name}</h3>
        {band && <p>{band}</p>}
      </div>
      <div className={styles.detail}>{children}</div>
    </li>
  )
}

/** `enough` is false when the whole check has too few answers. Then no activity gets a band. */
export function TaskRow({ task, enough }: { task: TaskOutcome; enough: boolean }) {
  const done = doneText(task)
  const time = timeText(task)
  const scale = enough ? scaleFor(task) : null
  // A finished round is not a right answer, so the naming activity has no marks.
  const hasMarks = task.id !== 'naming' && task.gap !== 'no-sound'

  return (
    <Row
      name={activityName(task.id)}
      band={enough && task.band !== null ? bandWords[task.band] : undefined}
    >
      {done && (
        <p>
          {task.id === 'reading' && 'Questions about the text: '}
          {done}.{time && ` ${time}.`}
        </p>
      )}
      {hasMarks && <MarkRow marks={task.marks} counts={task.counts} />}
      {scale && <TimeScale scale={scale} />}
      {task.gap !== null && <p>{gapSentence(task.id, task.gap)}</p>}
      {task.band !== null && !enough && <p>{tooFewActivities}</p>}
      {enough && doubtsToShow(task).map((doubt) => <DoubtNote key={doubt} doubt={doubt} />)}
    </Row>
  )
}

function DoubtNote({ doubt }: { doubt: Doubt }) {
  return (
    <p className={styles.doubt}>
      {doubtSentences[doubt]}
      {doubt === 'sound-is-weak-in-adults' && (
        <>
          {' '}
          Source: <SourceLink id="reis2020" />.
        </>
      )}
    </p>
  )
}

export function EverydayRow({
  everyday,
  responses,
}: {
  everyday: EverydayOutcome
  responses: Responses
}) {
  const strongest = everydayAnswers(responses).filter(({ id }) => everyday.strongest.includes(id))
  return (
    <Row name={activityName('everyday')}>
      <p>{everydaySentence(everyday)}</p>
      {strongest.length > 0 && (
        <>
          <p>You gave the strongest answer here:</p>
          <ul>
            {strongest.map(({ id, prompt, answer }) => (
              <li key={id}>
                {prompt} <strong>{answer}</strong>
              </li>
            ))}
          </ul>
        </>
      )}
    </Row>
  )
}
