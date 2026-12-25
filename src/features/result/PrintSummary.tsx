import { useState } from 'react'
import type { Result } from '../../scoring/types'
import type { Session } from '../../session/session'
import styles from './PrintSummary.module.css'
import { summarise } from './summary'

/** One A4 page. It is not shown on screen, and on paper it is the only thing shown. */
export function PrintSummary({ session, result }: { session: Session; result: Result }) {
  const [now] = useState(() => new Date())
  const summary = summarise(session, result, now)
  return (
    <div className={styles.sheet}>
      <h2>{summary.title}</h2>
      <p>{summary.about}</p>
      <p>{summary.language}</p>
      <p>
        <strong>{summary.next}</strong>
      </p>

      <table>
        <thead>
          <tr>
            <th scope="col">Activity</th>
            <th scope="col">What was asked</th>
            <th scope="col">Answers</th>
            <th scope="col">How it went</th>
            <th scope="col">Time</th>
          </tr>
        </thead>
        <tbody>
          {summary.rows.map(({ id, name, asked, answers, outcome, time }) => (
            <tr key={id}>
              <th scope="row">{name}</th>
              <td>{asked}</td>
              <td>{answers}</td>
              <td>{outcome}</td>
              <td>{time}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Published values</h3>
      {summary.published.map((value) => (
        <p key={value}>{value}</p>
      ))}

      <h3>Everyday reading</h3>
      <p>{summary.everyday}</p>
      <ul>
        {summary.everydayAnswers.map(({ id, prompt, answer }) => (
          <li key={id}>
            {prompt} <strong>{answer}</strong>
          </li>
        ))}
      </ul>

      <h3>My own notes</h3>
      <div className={styles.notes}>
        <div />
        <div />
        <div />
      </div>
      <p>{summary.forSpecialist}</p>
    </div>
  )
}
