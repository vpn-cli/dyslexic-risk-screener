import { namingRounds } from '../../content/activities'
import type { ActivityId, Responses } from '../../scoring/types'
import { IntroScreen } from './IntroScreen'
import { questionAt } from './items'
import { NamingRound } from './NamingRound'
import { QuestionScreen } from './QuestionScreen'
import { ReadingText } from './ReadingText'

/** The screen for one step of an activity. */
export function ActivityScreen({
  activity,
  step,
  sound,
}: {
  activity: ActivityId
  step: number
  sound: Responses['sound']
}) {
  if (step === -1) return <IntroScreen activity={activity} sound={sound} />
  if (activity === 'reading' && step === 0) return <ReadingText />

  const round = activity === 'naming' ? namingRounds[step] : undefined
  if (round) return <NamingRound round={round} isFirst={step === 0} />

  const question = questionAt(activity, step)
  if (!question) return null
  return (
    <QuestionScreen
      question={question}
      withClip={sound === 'on' && question.clip !== undefined}
      needsClip={activity === 'listen'}
      large={activity === 'madeup' || activity === 'listen'}
      // The text is gone once the questions start.
      canGoBack={step > (activity === 'reading' ? 1 : 0)}
    />
  )
}
