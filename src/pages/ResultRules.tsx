import { activityOrder } from '../content/activities'
import { passageItems } from '../content/passage'
import { accuracy, everyday, minDescribedTasks, naming, reading } from '../scoring/reference'
import { SourceLink } from '../ui/SourceLink'

const outOf100 = (share: number) => `${Math.round(share * 100)} in 100`
const seconds = (ms: number) => Math.round(ms / 100) / 10

/** Everything except the everyday questions gets described. */
const described = activityOrder.length - 1

/** The rules of src/scoring in plain words. The numbers come from the same constants. */
export function ResultRules() {
  return (
    <>
      <p>
        Fixed rules turn your answers into plain sentences. The averages come from studies. The
        lines between “went well”, “took effort” and “was hard” are our own, not those of a
        published test.
      </p>

      <h3>Activities with right answers</h3>
      <p>These are the sounds, the made-up words and the spelling by ear.</p>
      <ul>
        <li>Went well: at least {outOf100(accuracy.wellFrom)} answers were right.</li>
        <li>Took effort: at least {outOf100(accuracy.effortFrom)} were right.</li>
        <li>Was hard: fewer than that.</li>
      </ul>
      <p>
        “I’m not sure” counts as an answer, a skip does not. We say nothing if you answered fewer
        than {outOf100(accuracy.minAnswered)} questions, if more than {outOf100(accuracy.maxUnsure)}{' '}
        answers were “I’m not sure”, or if most answers came faster than a question can be read (
        {seconds(accuracy.minMedianMs.madeup)} seconds).
      </p>

      <h3>Naming numbers</h3>
      <p>
        We take the average time of your two rounds of {naming.digits} numbers. In the study (
        <SourceLink id={naming.source} />
        ), students without dyslexia took {seconds(naming.typicalMs)} seconds on average, and adults
        with dyslexia took {seconds(naming.dyslexiaMs)}.
      </p>
      <ul>
        <li>Went well: up to {seconds(naming.wellUpToMs)} seconds.</li>
        <li>Took effort: up to {seconds(naming.effortUpToMs)} seconds.</li>
        <li>Was hard: longer than that.</li>
      </ul>
      <p>
        These two lines are our own. We leave out a round under {seconds(naming.minMs)} or over{' '}
        {seconds(naming.maxMs)} seconds, because then something else went on.
      </p>

      <h3>The short text</h3>
      <p>
        Adults read English non-fiction silently at about {reading.averageWpm} words a minute on
        average. Most fall between {reading.mostFromWpm} and {reading.mostToWpm} (
        <SourceLink id={reading.source} />
        ). Our text is a short everyday story, so the comparison is a rough one.
      </p>
      <ul>
        <li>Went well: {reading.wellFromWpm} words a minute or more.</li>
        <li>Took effort: {reading.effortFromWpm} or more, which is half the average.</li>
        <li>Was hard: fewer than that.</li>
      </ul>
      <p>
        Your speed only counts if at least {reading.minUnderstood} of the {passageItems.length}{' '}
        questions are right. We leave out speeds over {reading.maxWpm} and under {reading.minWpm}{' '}
        words a minute. The first line is where the usual range of the study starts. The other lines
        are our own.
      </p>

      <h3>Everyday questions</h3>
      <p>
        The strongest answer gives 2 points, the middle one 1 and the last one 0. With{' '}
        {outOf100(everyday.oftenFrom)} of the possible points or more, we say that reading is often
        hard for you. From {outOf100(everyday.sometimesFrom)} we say sometimes. You need at least{' '}
        {everyday.minAnswered} answers. These lines are our own.
      </p>

      <h3>What to do next</h3>
      <p>This is also our own rule. It looks for a pattern, never at one weak activity alone.</p>
      <ul>
        <li>
          We suggest that you talk to someone who can assess if reading is often hard in your
          everyday life, if two activities were hard, or if one was hard and everyday reading is
          sometimes hard.
        </li>
        <li>
          We suggest that you keep an eye on it if one activity was hard, if two took effort, or if
          everyday reading is sometimes hard.
        </li>
        <li>Otherwise we say that nothing stood out. That does not rule dyslexia out.</li>
        <li>
          If we can describe fewer than {minDescribedTasks} of the {described} activities, we say
          that there are not enough answers. Only the everyday questions can still lead to the first
          suggestion.
        </li>
      </ul>
    </>
  )
}
