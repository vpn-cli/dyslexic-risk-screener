import { goTo, pages } from '../app/router'
import { EverydayRow, TaskRow } from '../features/result/ActivityRow'
import { MarkKey } from '../features/result/MarkRow'
import { HowSure, NextStep } from '../features/result/NextStep'
import { PrintSummary } from '../features/result/PrintSummary'
import styles from '../features/result/ResultPage.module.css'
import { WhatNow } from '../features/result/WhatNow'
import { score } from '../scoring/score'
import type { Session } from '../session/session'
import { useSession } from '../session/SessionProvider'
import { Button, ButtonLink } from '../ui/Button'
import { Page } from '../ui/Page'

export function Result() {
  const { session } = useSession()
  return (
    <Page title="Your result" className={styles.page}>
      {session && session.finishedOn !== null ? (
        <Finished session={session} />
      ) : (
        <NoResult started={session !== null} />
      )}
    </Page>
  )
}

function NoResult({ started }: { started: boolean }) {
  const { start } = useSession()
  return (
    <div className={styles.empty}>
      <h1 tabIndex={-1}>No result yet</h1>
      {started ? (
        <>
          <p>You have started the check but not finished it.</p>
          <ButtonLink look="primary" href={pages.check}>
            Carry on where you stopped
          </ButtonLink>
        </>
      ) : (
        <>
          <p>Your result will be here after you have done the check. It takes about 7 minutes.</p>
          <Button
            look="primary"
            onClick={() => {
              start()
              goTo('check')
            }}
          >
            Start the check
          </Button>
        </>
      )}
    </div>
  )
}

function Finished({ session }: { session: Session }) {
  const result = score(session)
  return (
    <>
      <div className={styles.body}>
        <NextStep result={result} />
        <HowSure next={result.next} english={session.english} />
        <section className={styles.section}>
          <h2>What you did</h2>
          <p>Each mark is one answer, in the order you were asked.</p>
          <MarkKey />
          <ol className={styles.rows}>
            <EverydayRow everyday={result.everyday} responses={session} />
            {result.tasks.map((task) => (
              <TaskRow key={task.id} task={task} enough={result.next !== 'not-enough'} />
            ))}
          </ol>
        </section>
        <WhatNow session={session} result={result} />
      </div>
      <PrintSummary session={session} result={result} />
    </>
  )
}
