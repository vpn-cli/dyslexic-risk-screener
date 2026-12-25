# Reading Check

Six short activities about reading in English, for people from 16. It takes about 7 minutes. At the
end there is one plain page: what went well, what took effort, reading settings to keep, and a
summary to print for a teacher or a specialist.

It does **not** tell anyone whether they have dyslexia, and it gives no score. It says what was
observed, how sure that is, and what to do next.

![Start page: a brown exercise book cover with the name label "Reading Check"](docs/start.png)

![Result: every answer is a mark on a line, with a plain sentence beside it](docs/result.png)

![Reading settings on night paper, with a sample text that changes](docs/settings.png)

<img src="docs/task-night.png" width="292" alt="Naming numbers on a phone, night paper" />

The answers in these pictures are made up.

## The activities

| Activity | What it looks at |
| --- | --- |
| Everyday reading | Six questions about reading at school, at home and in the family |
| Sounds in words | Rhymes, and taking one sound out of a word |
| Made-up words | Which made-up word sounds like a real one |
| Naming numbers | Two timed rounds of 36 numbers, said aloud |
| Hear it, spell it | Hear a made-up word, pick its spelling |
| A short text | Silent reading speed, and whether the text was understood |

All items were written for this app. Every research claim in it links to a source in
[`src/content/sources.ts`](src/content/sources.ts), with the date it was checked.

## How scoring works

Scoring is a set of pure functions in [`src/scoring/score.ts`](src/scoring/score.ts). They turn the
answers into plain observations and never into a total.

- Each activity gets one of three words: *went well*, *took effort* or *was hard today*.
- Or it gets none, with the reason: too few answers, mostly "I'm not sure", tapped too fast, not
  understood, interrupted, or the sound was off. An empty answer never becomes a middle value.
- Naming and reading times are shown beside published averages
  ([Engelhardt et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7825117/),
  [Brysbaert 2019](https://doi.org/10.1016/j.jml.2019.104047)).
- People who know another language better than English get lower lines for reading speed: two thirds
  of the others, the share that students in 15 second-language groups reached
  ([Kuperman et al. 2025](https://doi.org/10.1017/S0272263125000105)). For them a slow naming time is
  never called hard, and hard activities alone never lead to "talk to someone".
- One hard activity alone never leads to "talk to someone". Everyday answers with many signs of
  trouble always do. "Nothing stood out" is only said when no activity took effort.

The cut-offs are in [`src/scoring/reference.ts`](src/scoring/reference.ts). Most of them are our own, and the app says so.
**Nobody has tested this check against a full assessment.** That is its biggest limit.

## Privacy

There is no server, no account and no tracking. Answers and settings are kept in `localStorage`
until they are deleted in the app. The built page has a Content-Security-Policy that only allows
requests to its own origin, and an end-to-end test records every request to check it.

## Run it

Needs Node 22 (22.12 or newer) or Node 24.

```bash
npm ci
npm run dev        # http://127.0.0.1:4310
npm run build
```

```bash
npm run lint
npm run typecheck
npm test                          # unit tests
npx playwright install chromium webkit   # once
npm run build && npm run e2e      # end-to-end, keyboard and axe tests
```

The tests run in Chromium at two sizes and in WebKit, the engine of Safari on an iPhone. Axe checks
every screen on light and dark paper, and one test does the whole check with the keyboard
only. No automatic test proves that an app is accessible.

Five people, about 20 years old on average, did the old version of the check as a short exercise.
Their first languages are Marathi and Hindi. That was an informal trial, not a study. This version
has not been tried by a group yet, and we have no trial with people who are known to have dyslexia.

## Where things are

```
src/content     items, reading text, sources, help links
src/scoring     types, cut-offs and the scoring functions
src/session     the steps of a check, and saving them on the device
src/settings    reading settings and the reading ruler
src/audio       spoken clips and read aloud
src/features    the check and the result
src/pages       one file for each page
e2e             Playwright tests
```

## Credits

Fonts: [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next),
[Lexend](https://github.com/googlefonts/lexend) and [OpenDyslexic](https://github.com/antijingoist/opendyslexic), all
under the SIL Open Font License.

Spoken clips: made on a computer with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), an open
speech model under the Apache 2.0 licence, British voice `bf_emma`. It is not a recording of a person.
