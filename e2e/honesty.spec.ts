import { activityOrder } from '../src/content/activities'
import {
  button,
  expect,
  expectHeading,
  openSaved,
  pageText,
  resultOf,
  startCheck,
  test,
  titleOf,
  walk,
} from './helpers'
import { allHard, allRight, finishedBy, inAHurry, neverSure, skipsAll } from './people'

const notEnough = 'Not enough answers to say anything'
const bandOrNumber = /Went well|Took effort|Was hard|%/

test('skipping everything gives no judgement', async ({ page }) => {
  await startCheck(page)
  for (const { id } of activityOrder) {
    await expectHeading(page, titleOf(id))
    await button(page, 'Skip this activity').click()
  }
  await expectHeading(page, notEnough)
  expect(await pageText(page)).not.toMatch(bandOrNumber)
})

test('"I’m not sure" everywhere is named, not judged', async ({ page }) => {
  await startCheck(page)
  await walk(page, neverSure)
  await expectHeading(page, notEnough)
  await expect(resultOf(page, 'sounds').getByText('Not sure about all 8.')).toBeVisible()
  await expect(resultOf(page, 'sounds').getByText('More than half of your answers')).toBeVisible()
  expect(await pageText(page)).not.toMatch(bandOrNumber)
})

test('tapping the first option without waiting describes no activity', async ({ page }) => {
  await startCheck(page)
  await walk(page, inAHurry)
  await expect(resultOf(page, 'sounds').getByText('The answers came faster')).toBeVisible()
  await expect(resultOf(page, 'naming').getByText('The time is too short')).toBeVisible()
  await expect(resultOf(page, 'reading').getByText('The time is too short')).toBeVisible()
  expect(await pageText(page)).not.toMatch(bandOrNumber)
})

const pages = [
  { name: 'home', path: '/' },
  { name: 'help', path: '/#/help' },
  { name: 'about', path: '/#/about' },
  { name: 'settings', path: '/#/settings' },
  { name: 'result, talk', path: '/#/result', session: finishedBy(allHard, { english: 'second' }) },
  { name: 'result, well', path: '/#/result', session: finishedBy(allRight) },
  { name: 'result, not enough', path: '/#/result', session: finishedBy(skipsAll, { rounds: {} }) },
]
for (const { name, path, session } of pages) {
  test(`no false promise and no loose end in the words of: ${name}`, async ({ page }) => {
    await openSaved(page, path, { session })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const text = await pageText(page)
    expect(text).not.toMatch(/likelihood|risk level|clinical(?! or rehabilitation psychologist)|%/i)
    expect(text).not.toMatch(/\[DEBUG\]|\bNaN\b|\bundefined\b|\[object/)
  })
}
