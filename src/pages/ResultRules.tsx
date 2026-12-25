import { activityOrder } from '../content/activities'
import { passageItems } from '../content/passage'
import {
  accuracy,
  everyday,
  minDescribedTasks,
  naming,
  reading,
  secondLanguageReading,
} from '../scoring/reference'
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
        A skipped question does not count. We say nothing if you answered fewer
        than {outOf100(accuracy.minAnswered)} questions, if more than {outOf100(accuracy.maxUnsure)}{' '}
        answers were “I’m not sure”, or if most answers came faster than anyone can think (
        {accuracy.minMedianMs.madeup / 1000} seconds, or {accuracy.minMedianMs.listen / 1000} after a
        spoken word has ended).
      </p>
      <p>
        “I’m not sure” counts as not right. That alone never makes an activity “hard”: then we say
        that it took effort.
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
        Our text is a short story. Adults read English fiction silently at about{' '}
        {reading.averageWpm} words a minute on average. Most fall between {reading.mostFromWpm} and{' '}
        {reading.mostToWpm} (
        <SourceLink id={reading.source} />
        ).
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
      <p>
        If you know another language better than English, the lines
        are {secondLanguageReading.wellFromWpm} and {secondLanguageReading.effortFromWpm} words a
        minute instead. What else changes for you is under “If you know another language better”.
      </p>

      <h3>Everyday questions</h3>
      <p>
        We count how many of your answers point to trouble with reading, now, at school or in your
        family. The strongest answer gives 2 points, the middle one 1 and the last one 0. With{' '}
        {outOf100(everyday.manyFrom)} of the possible points or more, we call that many signs. From{' '}
        {outOf100(everyday.someFrom)}, or with one strongest answer, we call it some. You need at
        least {everyday.minAnswered} answers. These lines are our own.
      </p>

      <h3>What to do next</h3>
      <p>
        This is also our own rule. One hard activity alone never leads to the first suggestion. If
        you know another language better than English, two do not either.
      </p>
      <ul>
        <li>
          We suggest that you talk to someone who can assess your reading if your everyday answers
          show many signs of trouble, if two activities were hard, or if one was hard and your
          everyday answers show some signs.
        </li>
        <li>
          We suggest that you keep an eye on it if any activity took effort or was hard, or if your
          everyday answers show some signs.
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
