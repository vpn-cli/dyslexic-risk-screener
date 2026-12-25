import { expect, test as base, type Locator, type Page } from '@playwright/test'
import {
  activityOrder,
  everydayItems,
  listenItems,
  madeUpItems,
  namingRounds,
  soundItems,
  type Option,
} from '../src/content/activities'
import { passageItems } from '../src/content/passage'
import { SKIPPED, UNSURE, type ActivityId, type Responses } from '../src/scoring/types'
import { activitiesFor, type Session } from '../src/session/session'
import type { ReadingSettings } from '../src/settings/settings'
import type { Person } from './people'

export { expect }

/* Sound */

/** A WAV file without any sound. Chromium for tests may come without an mp3 decoder. */
function silence(seconds: number): Buffer {
  const rate = 4_000
  const samples = Buffer.alloc(Math.round(rate * seconds), 0x80)
  const head = Buffer.alloc(44)
  head.write('RIFF', 0)
  head.writeUInt32LE(36 + samples.length, 4)
  head.write('WAVEfmt ', 8)
  head.writeUInt32LE(16, 16) // size of this part
  head.writeUInt16LE(1, 20) // PCM
  head.writeUInt16LE(1, 22) // one channel
  head.writeUInt32LE(rate, 24)
  head.writeUInt32LE(rate, 28) // bytes per second
  head.writeUInt16LE(1, 32) // bytes per sample
  head.writeUInt16LE(8, 34) // bits per sample
  head.write('data', 36)
  head.writeUInt32LE(samples.length, 40)
  return Buffer.concat([head, samples])
}

export const clipFiles = '**/audio/*.mp3'

export async function serveClips(page: Page, seconds: number): Promise<void> {
  const body = silence(seconds)
  await page.route(clipFiles, (route) => route.fulfill({ body, contentType: 'audio/wav' }))
}

/**
 * Clips play for longer than any test looks at a question. The time of an answer then counts
 * from the moment the question appears, and not from the end of a clip, which no test can see.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    await serveClips(page, 20)
    await use(page)
  },
})

/* Finding things */

export const heading = (page: Page) => page.getByRole('heading', { level: 1 })
export const button = (scope: Page | Locator, name: string) =>
  scope.getByRole('button', { name, exact: true })
/** What people can read on the page now. Hidden parts, such as the print sheet, are left out. */
export const pageText = (page: Page) => page.locator('body').innerText()

export async function expectHeading(page: Page, text: string): Promise<void> {
  await expect(heading(page)).toHaveText(text)
  await expect(heading(page)).toBeFocused()
}

export const titleOf = (id: ActivityId): string =>
  activityOrder.find((activity) => activity.id === id)?.title ?? id

/** The part of the result about one activity. */
export const resultOf = (page: Page, id: ActivityId) =>
  page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { level: 3, name: titleOf(id), exact: true }) })

/* Starting somewhere */

/** Opens the app with this in its storage, as after an earlier visit. */
export async function openSaved(
  page: Page,
  path: string,
  { session, settings }: { session?: Session; settings?: ReadingSettings } = {},
): Promise<void> {
  // The icon has the same origin but no app, so nothing writes to the storage in between.
  await page.goto('/icon.svg')
  await page.evaluate(
    (saved) => {
      localStorage.clear()
      for (const [key, value] of Object.entries(saved)) {
        if (value) localStorage.setItem(`reading-check.${key}`, JSON.stringify(value))
      }
    },
    { session, settings },
  )
  await page.goto(path)
}

/** From here on time only moves when a test says so. Call it before the page opens. */
export async function stopClock(page: Page): Promise<void> {
  await page.clock.install({ time: new Date('2026-12-25T10:00:00Z') })
  await page.clock.pauseAt(new Date('2026-12-25T11:00:00Z'))
}

/** From the home page to the first activity, with a stopped clock. */
export async function startCheck(page: Page, sound: Responses['sound'] = 'on'): Promise<void> {
  await stopClock(page)
  await page.goto('/')
  await button(page, 'Start the check').click()
  await page.getByRole('radio', { name: /^Yes, or/ }).check()
  await page.getByRole('radio', { name: sound === 'on' ? /^Yes, I heard/ : /^No sound/ }).check()
  await button(page, 'Start').click()
}

/* Going through the check */

/** How a button gets pressed. */
export type Press = (target: Locator) => Promise<void>
const click: Press = (target) => target.click()

const questionsOf = (activity: Exclude<ActivityId, 'naming'>, person: Person) => {
  const pick = <Item extends { prompt: string; options: readonly Option[] }>(
    items: readonly Item[],
    choose: (item: Item) => string,
  ) => items.map((item) => ({ prompt: item.prompt, label: labelOf(item.options, choose(item)) }))
  switch (activity) {
    case 'everyday':
      return pick(everydayItems, person.everyday)
    case 'sounds':
      return pick(soundItems, person.choice)
    case 'madeup':
      return pick(madeUpItems, person.choice)
    case 'listen':
      return pick(listenItems, person.choice)
    case 'reading':
      return pick(passageItems, person.choice)
  }
}

function labelOf(options: readonly Option[], choice: string): string {
  if (choice === UNSURE) return 'I’m not sure'
  if (choice === SKIPPED) return 'Skip'
  const option = options.find(({ id }) => id === choice)
  if (!option) throw new Error(`There is no option ${choice}`)
  return option.label
}

/** Does every activity from its introduction on. Needs the stopped clock. */
export async function walk(
  page: Page,
  person: Person,
  { sound = 'on', press = click }: { sound?: Responses['sound']; press?: Press } = {},
): Promise<void> {
  for (const { id } of activitiesFor(sound)) await doActivity(page, id, person, press)
}

export async function doActivity(
  page: Page,
  id: ActivityId,
  person: Person,
  press: Press = click,
): Promise<void> {
  await expectHeading(page, titleOf(id))
  await press(button(page, 'Start'))
  if (id === 'naming') {
    await nameNumbers(page, person, press)
    return
  }
  if (id === 'reading') await readText(page, person, press)

  const questions = questionsOf(id, person)
  for (const [index, { prompt, label }] of questions.entries()) {
    await expect(page.getByText(placeText(id, index + 1), { exact: true })).toBeVisible()
    await expectHeading(page, prompt)
    await page.clock.fastForward(person.msPerAnswer)
    await press(button(page, label))
  }
}

/** The line in the bar that says where the person is, such as "Made-up words, 2 of 8". */
export function placeText(id: ActivityId, question: number): string {
  const steps = activityOrder.find((activity) => activity.id === id)?.steps ?? 0
  return id === 'reading'
    ? `${titleOf(id)}, question ${question} of ${steps - 1}`
    : `${titleOf(id)}, ${question} of ${steps}`
}

async function nameNumbers(page: Page, { namingMs }: Person, press: Press) {
  for (const [index] of namingRounds.entries()) {
    await expectHeading(page, `${index === 0 ? 'First' : 'Second'} round of numbers`)
    await press(button(page, 'Show the numbers'))
    // Here the button has the focus, so that the space bar stops the clock.
    await expect(button(page, 'Done')).toBeFocused()
    await page.clock.fastForward(namingMs)
    await press(button(page, 'Done'))
  }
}

async function readText(page: Page, { readingMs }: Person, press: Press) {
  await expectHeading(page, 'Ready to read?')
  await press(button(page, 'Show the text'))
  await expectHeading(page, 'Read at your normal speed')
  await page.clock.fastForward(readingMs)
  await press(button(page, 'I have read it'))
}

/* Keyboard */

/** Presses Tab until this has the focus, as somebody without a mouse has to. */
export async function tabTo(page: Page, target: Locator): Promise<void> {
  const hasFocus = () => target.evaluate((element) => element === document.activeElement)
  for (let presses = 0; presses < 40; presses += 1) {
    if (await hasFocus()) return
    await page.keyboard.press('Tab')
  }
  throw new Error(`Tab never reaches ${target}`)
}
