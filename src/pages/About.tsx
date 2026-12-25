import type { ReactNode } from 'react'
import { activityOrder } from '../content/activities'
import { sources } from '../content/sources'
import type { ActivityId } from '../scoring/types'
import { Page } from '../ui/Page'
import { SourceLink } from '../ui/SourceLink'
import styles from './About.module.css'
import { DeleteEverything } from './DeleteEverything'
import { ResultRules } from './ResultRules'

const activityNotes: Record<ActivityId, { looksAt: string; why: ReactNode }> = {
  everyday: {
    looksAt: 'Reading in your own life, at school and in your family.',
    why: (
      <>
        What adults said about their own reading history matched their reading tests fairly well (
        <SourceLink id="lefly2000" />
        ). Dyslexia is also more common in some families: about 45 in 100 children with a
        parent, brother or sister with dyslexia had it too, and about 12 in 100 without this link (
        <SourceLink id="snowling2016" />
        ).
      </>
    ),
  },
  sounds: {
    looksAt: 'Hearing the separate sounds inside a word.',
    why: (
      <>
        Adults with dyslexia had more trouble here, but the differences were smaller than in reading
        words (<SourceLink id="reis2020" />
        ). So a good result in this activity says little.
      </>
    ),
  },
  madeup: {
    looksAt: 'Turning letters into sounds when you cannot know the word by heart.',
    why: (
      <>
        Adults with dyslexia had more trouble with made-up words (<SourceLink id="reis2020" />
        ). In a study with a similar, longer task, they got about 39 of 60 right, and the comparison
        group got about 54 (<SourceLink id="heath2006" />
        ).
      </>
    ),
  },
  naming: {
    looksAt: 'How fast you can name things that you know well.',
    why: (
      <>
        People with dyslexia were clearly slower at this than others of the same age (
        <SourceLink id="araujo2019" />
        ). Our rows have as many numbers as those in a study with adults (
        <SourceLink id="engelhardt2021" />
        ).
      </>
    ),
  },
  listen: {
    looksAt: 'Matching the sounds you hear with letters.',
    why: 'We made this activity ourselves, with a computer voice. There is no separate study behind it.',
  },
  reading: {
    looksAt: 'How fast you read a text that you also understand.',
    why: (
      <>
        There is a good average to put your speed beside, from many studies of adults (
        <SourceLink id="brysbaert2019" />
        ).
      </>
    ),
  },
}

export function About() {
  return (
    <Page title="How it works">
      <h1 tabIndex={-1}>How it works</h1>
      <div className={styles.sections}>
        <Section title="What this is">
          <p>
            A self-check of about 7 minutes for people from 16 who read English. It shows what went
            well and what took effort. It cannot tell you if you have dyslexia.
          </p>
        </Section>

        <Section title="What dyslexia is">
          <p>
            Dyslexia is a difficulty with reading and spelling. It ranges from mild to severe.
            Trouble with speech sounds is common, but does not explain everything. This is what a
            panel of experts agreed on (<SourceLink id="carroll2025" />
            ).
          </p>
        </Section>

        <Section title="The six activities and why">
          <ol className={styles.ruled}>
            {activityOrder.map(({ id, title }) => (
              <li key={id}>
                <h3>{title}</h3>
                <p>{activityNotes[id].looksAt}</p>
                <p>{activityNotes[id].why}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="How the result is made">
          <ResultRules />
        </Section>

        <Section title="Why there is no score">
          <p>
            One number would look more certain than it is. These activities are short, and nobody has
            tested this check against a full assessment. A checklist cannot tell you if someone is
            dyslexic. Only a full assessment can (<SourceLink id="bda" />
            ).
          </p>
        </Section>

        <Section title="What it does not test">
          <p>
            Mixing up b and d. It is common in people who are just learning to read, and it often
            lasts longer in people with dyslexia (<SourceLink id="fernandes2025" />
            ). Because it happens to so many learners, we do not use it as a sign.
          </p>
          <p>It also does not test your handwriting, your eyesight or your hearing.</p>
        </Section>

        <Section title="If you know another language better">
          <p>
            Reading in a second language is slower. In one study, students read the same English
            texts in 16 places. Those with English as a second language reached about two thirds of
            the speed of British students on average, and two groups in India about three quarters (
            <SourceLink id="kuperman2025" />
            ). Dutch speakers also spent longer on each word in English, and this was similar with
            and without dyslexia (<SourceLink id="boeve2026" />
            ).
          </p>
          <p>If you tell us that you know another language better, your result changes:</p>
          <ul>
            <li>The lines for your reading speed are a third lower.</li>
            <li>
              Naming numbers can take effort, but it is never called hard. We found no average for
              you.
            </li>
            <li>
              Hard activities alone do not lead to the advice to talk to someone. Your everyday
              answers have to show some signs too.
            </li>
          </ul>
          <p>
            The other three activities have the same lines for everybody, because we found no study
            to change them by. They can look harder than they should.
          </p>
        </Section>

        <Section title="Your privacy">
          <p>
            Your answers, your times, the day you took the check and your reading settings are kept
            in the storage of this browser (its name is localStorage). They are never sent anywhere.
          </p>
          <p>
            The fonts and sounds come with the app. The page also has a rule that makes your browser
            block requests to other places. Links to sources and to places that help open other
            websites, but only when you choose them.
          </p>
          <DeleteEverything />
        </Section>

        <Section title="Sources">
          <ul className={styles.ruled}>
            {Object.values(sources).map(({ id, authors, year, title, where, url, finding }) => (
              <li key={id}>
                <p>
                  {authors}, {year}.{' '}
                  <a href={url} rel="noreferrer">
                    {title}
                  </a>
                  . {where}.
                </p>
                <p className={styles.finding}>{finding}</p>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </Page>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <div className={styles.text}>{children}</div>
    </section>
  )
}
