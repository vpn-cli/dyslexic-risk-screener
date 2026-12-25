import type { Responses, Result, TaskId, TaskOutcome } from '../../scoring/types'
import type { Session } from '../../session/session'
import {
  activityName,
  bandWords,
  doneText,
  everydayAnswers,
  everydaySentence,
  forSpecialist,
  gapShort,
  languageNotes,
  longDate,
  nextStepWords,
  publishedValues,
  timeText,
  whatThisIs,
  whatWasAsked,
} from './wording'

export interface SummaryRow {
  id: TaskId
  name: string
  asked: string
  answers: string
  outcome: string
  time: string
}

export interface Summary {
  title: string
  about: string
  language: string
  next: string
  rows: readonly SummaryRow[]
  published: readonly string[]
  everyday: string
  everydayAnswers: ReturnType<typeof everydayAnswers>
  forSpecialist: string
}

type SummarySession = Responses & Pick<Session, 'finishedOn'>

/** The one page to take along, as data. The print and the copied text both come from it. */
export function summarise(session: SummarySession, result: Result, now: Date): Summary {
  const done = session.finishedOn === null ? null : longDate(new Date(session.finishedOn))
  const { heading, why } = nextStepWords(result)
  return {
    title: `Reading Check, notes from ${longDate(now) ?? 'today'}`,
    about: done ? `${whatThisIs} Done on ${done}.` : whatThisIs,
    language: languageNotes[session.english],
    // "Further down" and the like only make sense on the page.
    next: result.next === 'not-enough' ? `${heading}.` : [`${heading}.`, ...why].join(' '),
    rows: result.tasks.map((task) => ({
      id: task.id,
      name: activityName(task.id),
      asked: whatWasAsked[task.id],
      answers: doneText(task) ?? 'None',
      outcome: outcome(task, result),
      time: timeText(task) ?? 'No usable time',
    })),
    published: publishedValues(session.english),
    everyday: everydaySentence(result.everyday),
    everydayAnswers: everydayAnswers(session),
    forSpecialist,
  }
}

const outcome = (task: TaskOutcome, { enough }: Result) => {
  if (task.band === null) return gapShort[task.gap]
  return enough ? bandWords[task.band] : 'Too little to go on'
}

export function summaryText(session: SummarySession, result: Result, now: Date): string {
  const summary = summarise(session, result, now)
  return [
    summary.title,
    summary.about,
    summary.language,
    '',
    summary.next,
    '',
    'What was done',
    ...summary.rows.map(
      ({ name, asked, answers, outcome: how, time }) =>
        `- ${name} (${asked}): ${answers}. ${how}. ${time}.`,
    ),
    '',
    'Published values',
    ...summary.published.map((value) => `- ${value}`),
    '',
    'Everyday reading',
    summary.everyday,
    ...summary.everydayAnswers.map(({ prompt, answer }) => `- ${prompt} ${answer}.`),
    '',
    summary.forSpecialist,
  ].join('\n')
}
