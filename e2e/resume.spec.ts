import { everydayItems } from '../src/content/activities'
import type { Session } from '../src/session/session'
import {
  button,
  expect,
  expectHeading,
  heading,
  openSaved,
  placeText,
  startCheck,
  stopClock,
  test,
} from './helpers'
import { allRight, finishedBy, sessionAt, skipsAll } from './people'

const place = (activity: 'everyday' | 'naming' | 'reading', step: number) =>
  sessionAt({ at: 'activity', activity, step })

test('a reload in an activity keeps the place and the answers', async ({ page }) => {
  await startCheck(page)
  await button(page, 'Start').click()
  await button(page, 'A bit harder').click()
  await button(page, 'Sometimes').click()
  const third = page.getByText(placeText('everyday', 3), { exact: true })
  await expect(third).toBeVisible()

  await page.reload()
  await expect(third).toBeVisible()
  await expect(heading(page)).toHaveText(everydayItems[2]?.prompt ?? '')
  await button(page, 'Back').click()
  await expect(button(page, 'Sometimes')).toHaveAttribute('aria-pressed', 'true')
  await button(page, 'Back').click()
  await expect(button(page, 'A bit harder')).toHaveAttribute('aria-pressed', 'true')
})

test('the home page offers to carry on', async ({ page }) => {
  await openSaved(page, '/', { session: place('everyday', 3) })
  await page.getByRole('link', { name: 'Carry on where you stopped' }).click()
  await expect(page.getByText(placeText('everyday', 4), { exact: true })).toBeVisible()
})

for (const { activity, press, running, ready } of [
  {
    activity: 'naming',
    press: 'Show the numbers',
    running: 'Say the numbers aloud',
    ready: 'First round of numbers',
  },
  {
    activity: 'reading',
    press: 'Show the text',
    running: 'Read at your normal speed',
    ready: 'Ready to read?',
  },
] as const) {
  test(`a break in the timed round of ${activity} starts it again`, async ({ page }) => {
    await openSaved(page, '/#/check', { session: place(activity, 0) })
    await button(page, press).click()
    await expect(heading(page)).toHaveText(running)
    await page.reload()
    await expect(heading(page)).toHaveText(ready)

    await button(page, press).click()
    await button(page, 'Pause').click()
    await expectHeading(page, 'Paused')
    await button(page, 'Carry on').click()
    await expectHeading(page, ready)
    await expect(page.getByText('the time no longer counts')).toBeVisible()
  })
}

test('a pause hides the question and its time does not count', async ({ page }) => {
  await stopClock(page)
  await openSaved(page, '/#/check', { session: place('everyday', 0) })
  const question = everydayItems[0]?.prompt ?? ''
  await expect(heading(page)).toHaveText(question)
  await page.clock.fastForward(1_000)
  await button(page, 'Pause').click()
  await expectHeading(page, 'Paused')
  await expect(page.getByText(question)).toBeHidden()
  await page.clock.fastForward(600_000)
  await button(page, 'Carry on').click()
  await expectHeading(page, question)
  await page.clock.fastForward(1_000)
  await button(page, 'No').click()

  const saved = () => page.evaluate(() => localStorage.getItem('reading-check.session') ?? '')
  await expect.poll(saved).toContain('"everyday-school":{"choice":"no","ms":2000}')
})

test('stopping early goes straight to the result', async ({ page }) => {
  await openSaved(page, '/#/check', { session: place('everyday', 2) })
  await button(page, 'Pause').click()
  await button(page, 'Stop here and see the result').click()
  await expectHeading(page, 'Not enough answers to say anything')
})

for (const [name, entry] of [
  ['cut off', '{"version":1,"place":'],
  ['of another version', '{"version":0}'],
  ['at a step that does not exist', JSON.stringify(place('everyday', 99))],
] as const) {
  test(`a saved check that is ${name} gives a fresh home page`, async ({ page }) => {
    await page.goto('/icon.svg')
    await page.evaluate((text) => localStorage.setItem('reading-check.session', text), entry)
    await page.goto('/')
    await expect(button(page, 'Start the check')).toBeVisible()
  })
}

test('two open tabs show the same check', async ({ page, context }) => {
  await openSaved(page, '/#/check', { session: place('everyday', 0) })
  const other = await context.newPage()
  await other.goto('/#/check')
  await expect(other.getByText(placeText('everyday', 1), { exact: true })).toBeVisible()

  await button(page, 'A bit harder').click()
  await expect(other.getByText(placeText('everyday', 2), { exact: true })).toBeVisible()

  await other.goto('/#/about')
  await button(other, 'Delete everything on this device').click()
  await other.getByRole('dialog').getByRole('button', { name: 'Delete everything', exact: true }).click()
  await expectHeading(page, 'Before you start')
})

test('a browser that stores nothing does not promise to keep the answers', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new DOMException('Blocked', 'SecurityError')
      },
    })
  })
  await startCheck(page)
  await button(page, 'Start').click()
  await button(page, 'Pause').click()
  await expect(page.getByText('This browser does not let it keep your answers.')).toBeVisible()
  await button(page, 'Carry on').click()
  await expectHeading(page, everydayItems[0]?.prompt ?? '')
})

test('starting again from the result asks first', async ({ page }) => {
  await openSaved(page, '/#/result', { session: finishedBy(skipsAll, { rounds: {} }) })
  await button(page, 'Do the check again').click()
  await button(page, 'Cancel').click()
  await expect(heading(page)).toHaveText('Not enough answers to say anything')
  await button(page, 'Do the check again').click()
  await button(page, 'Delete them and start again').click()
  await expectHeading(page, 'Before you start')
})

test('a result saved before the language question changed still opens', async ({ page }) => {
  const old = { ...finishedBy(allRight), english: 'later' } as unknown as Session
  await openSaved(page, '/#/result', { session: old })
  await expect(heading(page)).toHaveText('Nothing stood out today')
  await expect(page.getByText('You know another language better than English. These')).toBeVisible()
})
