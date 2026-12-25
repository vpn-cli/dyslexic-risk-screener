import type { Page } from '@playwright/test'
import { activityOrder } from '../src/content/activities'
import type { ActivityId } from '../src/scoring/types'
import type { Session } from '../src/session/session'
import { defaults, type ReadingSettings } from '../src/settings/settings'
import { button, expect, openSaved, titleOf } from './helpers'
import { allHard, allRight, finishedBy, sessionAt, skipsAll } from './people'

export interface Screen {
  name: string
  path: string
  /** The page part of the title in the browser tab. The home page has only the app name. */
  title?: string
  session?: Session
  /** What to press to get there. */
  press?: string
}

const inCheck = (id: ActivityId, step: number): Omit<Screen, 'name'> => ({
  path: '/#/check',
  title: titleOf(id),
  session: sessionAt({ at: 'activity', activity: id, step }),
})
const withResult = (session: Session): Omit<Screen, 'name'> => ({
  path: '/#/result',
  title: 'Your result',
  session,
})

/** Every screen of the app. */
export const screens: readonly Screen[] = [
  { name: 'home', path: '/' },
  { name: 'home with a result', path: '/', session: finishedBy(allRight) },
  { name: 'setup', path: '/#/check', title: 'Before you start', session: sessionAt({ at: 'setup' }) },
  ...activityOrder.map(({ id }) => ({ name: `introduction of ${id}`, ...inCheck(id, -1) })),
  ...activityOrder.map(({ id }) => ({ name: `first step of ${id}`, ...inCheck(id, 0) })),
  { name: 'numbers', ...inCheck('naming', 0), press: 'Show the numbers' },
  { name: 'text', ...inCheck('reading', 0), press: 'Show the text' },
  { name: 'question about the text', ...inCheck('reading', 1) },
  { name: 'pause', ...inCheck('madeup', 2), title: 'Paused', press: 'Pause' },
  { name: 'reading settings in the check', ...inCheck('madeup', 2), press: 'Reading settings' },
  { name: 'result, talk', ...withResult(finishedBy(allHard, { english: 'second' })) },
  { name: 'result, nothing stood out', ...withResult(finishedBy(allRight)) },
  { name: 'result, not enough', ...withResult(finishedBy(skipsAll, { rounds: {}, sound: 'off' })) },
  { name: 'no result', path: '/#/result', title: 'Your result' },
  { name: 'settings', path: '/#/settings', title: 'Reading settings' },
  { name: 'help', path: '/#/help', title: 'Get help' },
  { name: 'about', path: '/#/about', title: 'How it works' },
]

export async function show(
  page: Page,
  { path, title, session, press }: Screen,
  settings: Partial<ReadingSettings> = {},
): Promise<void> {
  await openSaved(page, path, { session, settings: { ...defaults, ...settings } })
  if (press) await button(page, press).click()
  await expect(page).toHaveTitle(title ? `${title} | Reading Check` : 'Reading Check')
  // Letters have their final size once the font is there.
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
}
