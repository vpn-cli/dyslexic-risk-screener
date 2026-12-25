import type { Locator, Page } from '@playwright/test'
import { listenPractice, madeUpPractice, soundPractice } from '../src/content/activities'
import { passage } from '../src/content/passage'
import {
  button,
  expect,
  expectHeading,
  heading,
  openSaved,
  placeText,
  resultOf,
  startCheck,
  stopClock,
  test,
  walk,
} from './helpers'
import { allRight, allWrong, finishedBy, sessionAt } from './people'

test('everything right: nothing stood out', async ({ page }) => {
  await startCheck(page)
  await walk(page, allRight)
  await expectHeading(page, 'Nothing stood out today')
  await expect(page.getByText('This cannot rule out dyslexia.')).toBeVisible()
  for (const id of ['sounds', 'madeup', 'naming', 'listen', 'reading'] as const) {
    await expect(resultOf(page, id).getByText('Went well', { exact: true })).toBeVisible()
  }
})

test('many wrong answers: talk to someone, with a way to help', async ({ page }) => {
  await startCheck(page)
  await walk(page, allWrong)
  await expectHeading(page, 'It is worth talking to someone about your reading')
  await expect(resultOf(page, 'sounds').getByText('None of the 8 right.')).toBeVisible()
  await page.getByRole('link', { name: 'Where to get help' }).click()
  await expectHeading(page, 'Get help')
})

test('the picture has one mark for each question', async ({ page }) => {
  await openSaved(page, '/#/result', { session: finishedBy(allRight) })
  for (const [id, count] of [['sounds', 8], ['madeup', 8], ['listen', 6], ['reading', 4]] as const) {
    const picture = resultOf(page, id).getByRole('img', { name: `Your ${count} answers as marks` })
    await expect(picture.locator('svg')).toHaveCount(count)
  }
})

for (const [id, item] of [
  ['sounds', soundPractice],
  ['madeup', madeUpPractice],
  ['listen', listenPractice],
] as const) {
  test(`the practice question of ${id} says how it went`, async ({ page }) => {
    await openSaved(page, '/#/check', { session: sessionAt({ at: 'activity', activity: id, step: -1 }) })
    for (const { id: option, label } of item.options) {
      await button(page, label).click()
      await expect(page.getByText(option === item.answer ? /^Yes\./ : /^Not that one\./)).toBeVisible()
    }
  })
}

test('the text is gone when its questions start', async ({ page }) => {
  await openSaved(page, '/#/check', { session: sessionAt({ at: 'activity', activity: 'reading', step: 0 }) })
  const start = page.getByText(passage[0] ?? '')
  await button(page, 'Show the text').click()
  await expect(start).toBeVisible()
  await button(page, 'I have read it').click()
  await expect(page.getByText(placeText('reading', 1), { exact: true })).toBeVisible()
  await expect(start).toHaveCount(0)
})

/**
 * Two presses in the same place, as when somebody is not sure that the first one worked. Needs
 * the stopped clock, because the taps of a test can be far apart.
 */
async function pressTwice(page: Page, target: Locator, hasTouch: boolean): Promise<void> {
  const box = await target.boundingBox()
  if (!box) throw new Error('The button is not on the screen')
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  if (hasTouch) {
    await page.touchscreen.tap(x, y)
    await page.clock.fastForward(200)
    await page.touchscreen.tap(x, y)
  } else {
    await page.mouse.dblclick(x, y)
  }
}

test('a double press answers only one question', async ({ page, hasTouch }) => {
  await stopClock(page)
  await openSaved(page, '/#/check', { session: sessionAt({ at: 'activity', activity: 'everyday', step: 0 }) })
  await pressTwice(page, button(page, 'I’m not sure'), hasTouch)
  await expect(page.getByText(placeText('everyday', 2), { exact: true })).toBeVisible()
})

test('a double press does not skip a timed round', async ({ page, hasTouch }) => {
  await stopClock(page)
  await openSaved(page, '/#/check', { session: sessionAt({ at: 'activity', activity: 'naming', step: 0 }) })
  await pressTwice(page, button(page, 'Show the numbers'), hasTouch)
  await expect(heading(page)).toHaveText('Say the numbers aloud')

  await page.clock.fastForward(1_000)
  await pressTwice(page, button(page, 'Skip this round'), hasTouch)
  await expect(heading(page)).toHaveText('Second round of numbers')
})
