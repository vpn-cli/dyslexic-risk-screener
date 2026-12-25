import { activityOrder, everydayItems, namingRounds } from '../../content/activities'
import { passageItems, passageWords } from '../../content/passage'
import { sources, type SourceId } from '../../content/sources'
import { minDescribedTasks, naming, reading, secondLanguageReading } from '../../scoring/reference'
import {
  SKIPPED,
  UNSURE,
  type ActivityId,
  type Band,
  type Counts,
  type Doubt,
  type EverydayOutcome,
  type Gap,
  type Mark,
  type NextStep,
  type Responses,
  type Result,
  type TaskId,
  type TaskOutcome,
} from '../../scoring/types'

/* Every sentence of the result lives here, so the page, the print and the copied text agree. */

const list = new Intl.ListFormat('en-GB', { type: 'conjunction' })
const day = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' })

/** Null when a stored date cannot be read. */
export const longDate = (date: Date): string | null =>
  Number.isNaN(date.getTime()) ? null : day.format(date)

export const activityName = (id: ActivityId): string =>
  activityOrder.find((activity) => activity.id === id)?.title ?? id

export const citation = (id: SourceId): string => `${sources[id].authors}, ${sources[id].year}`

/* The next step */

const headings: Record<NextStep, string> = {
  talk: 'It is worth talking to someone about your reading',
  notice: 'Something to keep an eye on',
  'nothing-stood-out': 'Nothing stood out today',
  'not-enough': 'Not enough answers to say anything',
}

const whatToDo: Record<NextStep, readonly string[]> = {
  talk: [
    'Take this page with you to a psychologist or a special educator. They can look at your reading properly, which this check cannot.',
  ],
  notice: [
    'Watch how reading goes in your daily life over the next few weeks. Try the reading settings and keep what feels easier.',
    'If it bothers you at school or work, ask someone about it.',
  ],
  'nothing-stood-out': [
    'This cannot rule out dyslexia. A check this short misses things. If reading is hard for you, ask anyway.',
  ],
  'not-enough': [
    'You can do the check again when you have about 7 quiet minutes. That replaces the answers you have now.',
  ],
}

export interface NextStepWords {
  heading: string
  why: readonly string[]
  todo: readonly string[]
}

export function nextStepWords(result: Result): NextStepWords {
  return { heading: headings[result.next], why: reasons(result), todo: whatToDo[result.next] }
}

function reasons({ next, everyday, tasks, enough }: Result): string[] {
  const level = everyday.level && everydaySentence(everyday)
  const hard = namesWith(tasks, 'hard')
  const effort = namesWith(tasks, 'effort')
  const well = namesWith(tasks, 'well')
  const described = hard.length + effort.length + well.length
  const wasHard = hard.length > 0 && `${list.format(hard)} ${hard.length === 1 ? 'was' : 'were'} hard today.`
  const tookEffort = effort.length > 0 && `${list.format(effort)} took effort.`

  switch (next) {
    case 'talk':
      return everyday.level === 'many'
        ? sentences(
            level,
            'That alone is a good reason to ask.',
            enough ? wasHard : 'Too few activities were done to add anything to that.',
          )
        : sentences(wasHard, tookEffort, level)
    case 'notice':
      return sentences(
        wasHard,
        // In a first language this would be a reason to talk to someone, so say why it is not.
        hard.length > 1 && 'You know another language better than English, and that alone can be the reason.',
        tookEffort,
        everyday.level === 'some' && level,
      )
    case 'nothing-stood-out':
      return sentences(
        well.length > 0 && `${list.format(well)} went well.`,
        described < tasks.length && 'The rest could not be described.',
        level,
      )
    case 'not-enough':
      return sentences(
        `${described === 0 ? 'None' : `Only ${described}`} of the ${tasks.length} activities after the everyday questions could be described. It takes at least ${minDescribedTasks}.`,
        'This is not a good sign or a bad one.',
        level && 'Your answers about everyday reading do say something. They are further down.',
      )
  }
}

const namesWith = (tasks: readonly TaskOutcome[], band: Band) =>
  tasks.filter((task) => task.band === band).map(({ id }) => `“${activityName(id)}”`)

const sentences = (...parts: readonly (string | false | null)[]) =>
  parts.filter((part): part is string => Boolean(part))

/* How sure this is */

export const howSure =
  'Not very. This is a short check with few questions, and it has not been tried out against a full assessment.'
export const ownLines =
  'The lines between “went well”, “took effort” and “was hard” are our own.'
export const secondLanguage =
  'You know another language better than English. These activities can look hard for that reason alone. Reading in a second language is slower, with and without dyslexia, so the lines for your reading speed are lower.'

/* One activity */

export const markNames: Record<Mark, string> = {
  right: 'right',
  wrong: 'not right',
  unsure: 'not sure',
  skipped: 'skipped',
}

export const bandWords: Record<Band, string> = {
  well: 'Went well',
  effort: 'Took effort',
  hard: 'Was hard today',
}

/** Shown in place of a band when the whole check has too few answers. */
export const tooFewActivities =
  'With so few activities done, this one alone is too little to go on.'

const gapSentences: Record<Gap, string> = {
  'not-done': 'You left this one out, so there is nothing to describe.',
  'few-answers': 'More than a quarter of the questions were skipped, so there is too little to describe.',
  'mostly-unsure':
    'More than half of your answers were “I’m not sure”. That is a fair answer, but it does not show how this went.',
  'too-fast': 'The answers came faster than the questions can be read, so they are not described.',
  interrupted: 'The time is so long that something probably came in between, so it is not used.',
  'few-understood': `At least ${reading.minUnderstood} of the ${passageItems.length} questions must be right before the reading speed says anything.`,
  'no-sound': 'There was no sound, so this one was left out.',
}

/** Where the general sentence would not fit what the person did. */
const gapsByTask: Partial<Record<TaskId, Partial<Record<Gap, string>>>> = {
  naming: {
    'too-fast': `The time is too short for ${naming.digits} numbers said aloud, so it is not used.`,
  },
  reading: {
    'not-done': 'The reading was not timed, so there is nothing to say about your speed.',
    'few-answers': `It takes answers to at least ${reading.minUnderstood} questions before the reading speed says anything.`,
    'too-fast': 'The time is too short to read the whole text, so it is not used.',
  },
}

export const gapSentence = (id: TaskId, gap: Gap): string =>
  gapsByTask[id]?.[gap] ?? gapSentences[gap]

/** For the narrow column of the printed table. */
export const gapShort: Record<Gap, string> = {
  'not-done': 'Not done',
  'few-answers': 'Too few answers',
  'mostly-unsure': 'Mostly not sure',
  'too-fast': 'Too fast to describe',
  interrupted: 'Too long to describe',
  'few-understood': 'Too few questions right',
  'no-sound': 'Left out, no sound',
}

export const doubtSentences: Record<Doubt, string> = {
  'second-language':
    'You know another language better than English, and that alone can make this look hard.',
  'one-round': 'Only one round gave a time that can be used, so this is less sure.',
  'unsure-counts':
    '“I’m not sure” counts as not right here. That alone never makes an activity “hard”.',
  'sound-is-weak-in-adults':
    'In studies with adults, sound tasks showed smaller differences than reading words did. This one says little by itself.',
}

/** Doubts belong to a band. That something can "look hard" is no help where it went well. */
export const doubtsToShow = ({ band, doubts }: TaskOutcome): readonly Doubt[] =>
  band === null ? [] : doubts.filter((doubt) => doubt !== 'second-language' || band !== 'well')

export function countsText({ total, right, wrong, unsure, skipped }: Counts): string {
  if (skipped === total) return `All ${total} skipped`
  if (right === total) return `All ${total} right`
  if (wrong === total) return `None of the ${total} right`
  if (unsure === total) return `Not sure about all ${total}`
  const parts =
    right + wrong === 0
      ? [`${unsure} of ${total} not sure`]
      : [
          `${right} of ${total} right`,
          wrong > 0 && `${wrong} not right`,
          unsure > 0 && `${unsure} not sure`,
        ]
  return sentences(...parts, skipped > 0 && `${skipped} skipped`).join(', ')
}

/** What the person did, as counts. Null when the activity was never offered. */
export function doneText(task: TaskOutcome): string | null {
  if (task.gap === 'no-sound') return null
  if (task.id !== 'naming') return countsText(task.counts)
  // Nobody hears the numbers, so there is no "right" here, only finished rounds.
  if (task.counts.skipped === 0) {
    return task.doubts.includes('one-round')
      ? 'Both rounds finished, one time used'
      : 'Both rounds finished'
  }
  return task.counts.right === 0 ? 'Both rounds skipped' : 'One round finished, one skipped'
}

/** The time as a plain fact, or null when it cannot be used. */
export function timeText(task: TaskOutcome): string | null {
  if (task.band === null) return null
  switch (task.id) {
    case 'naming':
      return task.averageMs === null
        ? null
        : `About ${seconds(task.averageMs)} for ${naming.digits} numbers`
    case 'reading':
      return task.wordsPerMinute === null
        ? null
        : `About ${Math.round(task.wordsPerMinute)} words a minute`
    default:
      return task.medianMs === null ? null : `About ${seconds(task.medianMs)} for each`
  }
}

const wholeSeconds = (ms: number) => Math.max(1, Math.round(ms / 1000))
const seconds = (ms: number) => {
  const count = wholeSeconds(ms)
  return count === 1 ? '1 second' : `${count} seconds`
}

/* Everyday questions */

/** Counts only. The questions are about now, school and family, so "often hard" could be untrue. */
export function everydaySentence(everyday: EverydayOutcome): string {
  const { level, answered, total, pointing, tooFast } = everyday
  if (level) {
    if (pointing === 0) return `None of your ${answered} everyday answers points to trouble with reading.`
    const strong = everyday.strongest.length
    const strongly = strong === 0 ? '' : pointing === 1 ? ', and strongly' : `, ${strong} of them strongly`
    const part = pointing === answered ? `All ${answered} of your` : `${pointing} of your ${answered}`
    return `${part} everyday answers ${pointing === 1 ? 'points' : 'point'} to trouble with reading${strongly}.`
  }
  if (tooFast) return gapSentences['too-fast']
  if (answered === 0) return 'You left these questions out, so there is nothing to describe.'
  return `You answered ${answered} of the ${total} questions. That is too few to describe.`
}

export const everydayAnswers = ({ answers }: Responses) =>
  everydayItems.map(({ id, prompt, options }) => {
    const choice = answers[id]?.choice ?? SKIPPED
    const label = options.find((option) => option.id === choice)?.label
    return { id, prompt, answer: label ?? (choice === UNSURE ? 'Not sure' : 'Skipped') }
  })

/* Times beside published values */

export const namingLabels = {
  you: (ms: number, rounds: number) =>
    `You, ${wholeSeconds(ms)} s ${rounds === 1 ? 'in one round' : 'on average'}`,
  typical: `Students without dyslexia, ${wholeSeconds(naming.typicalMs)} s on average`,
  dyslexia: `Adults with dyslexia, ${wholeSeconds(naming.dyslexiaMs)} s on average`,
  note: 'The two groups overlap a lot, so one time cannot tell them apart. Your time also includes the press on the button.',
}

export const readingLabels = {
  you: (wordsPerMinute: number) => `You, ${Math.round(wordsPerMinute)} words a minute`,
  average: `Average for stories, ${reading.averageWpm} words a minute`,
  most: `Most adults, ${reading.mostFromWpm} to ${reading.mostToWpm} words a minute`,
  note: 'These values are for adults who read English fiction silently. Our story is short, so the comparison is a rough one.',
  second: `Our estimate for a second language, ${secondLanguageReading.averageWpm} words a minute`,
  secondNote:
    'The average is for adults who read English fiction silently. In a second language, students read at about two thirds of the speed of British students, and our estimate uses that share. It is a rough one.',
}

export const beyondTheEnd =
  'Your value lies beyond the end of this line, so your mark stands at the end.'

/* Only on paper and in the copied text */

export const whatThisIs =
  'A self-check of reading in English. It describes how a few short activities went on one day. It cannot tell anyone whether they have dyslexia.'

export const languageNotes: Record<Responses['english'], string> = {
  first: 'Language: knows no other language better than English.',
  second:
    'Language: knows another language better than English. The activities can look hard for that reason alone.',
  unsaid: 'Language: did not say if they know another language better than English.',
}

export const whatWasAsked: Record<TaskId, string> = {
  sounds: 'Find rhymes, and take one sound out of a word',
  madeup: 'Pick the made-up word that sounds like a real one',
  naming: `Say ${naming.digits} numbers aloud, in each of ${namingRounds.length} rounds`,
  listen: 'Hear a made-up word and pick its spelling',
  reading: `Read a text of ${passageWords} words, then answer ${passageItems.length} questions`,
}

export const publishedValues = (english: Responses['english']): readonly string[] => [
  `Naming ${naming.digits} numbers: students without dyslexia took ${wholeSeconds(naming.typicalMs)} s on average, adults with dyslexia ${wholeSeconds(naming.dyslexiaMs)} s. The groups overlap a lot (${citation(naming.source)}).`,
  `Silent reading of stories: most adults read ${reading.mostFromWpm} to ${reading.mostToWpm} words a minute, ${reading.averageWpm} on average (${citation(reading.source)}).`,
  ...(english === 'second'
    ? [
        `English as a second language: students read at about two thirds of the speed of British students (${citation(secondLanguageReading.source)}). The app’s lines for reading speed are lower for that reason.`,
      ]
    : []),
]

export const forSpecialist =
  'For a teacher or specialist: this is a self-check of about 7 minutes without norms. Cut-offs are the app’s own. Please don’t use it as a test result.'
