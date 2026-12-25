import { defaults, ranges } from '../src/settings/settings'
import { button, expect, heading, openSaved, pageText, test } from './helpers'
import { allHard, finishedBy, skipsAll } from './people'

const longest = finishedBy(allHard, { english: 'second' })
const largest = {
  ...defaults,
  font: 'opendyslexic',
  size: ranges.size.max,
  line: ranges.line.max,
  letter: ranges.letter.max,
} as const

for (const [name, session] of [
  ['everything hard', longest],
  ['nothing done', finishedBy(skipsAll, { rounds: {} })],
] as const) {
  test(`the largest text still prints on one page: ${name}`, async ({ page }) => {
    await openSaved(page, '/#/result', { session, settings: largest })
    await expect(heading(page)).toBeVisible()
    const pdf = await page.pdf({ preferCSSPageSize: true })
    // "/Type /Page", but not "/Type /Pages", which is the list of them.
    expect(pdf.toString('latin1').match(/\/Type\s*\/Page(?![a-z])/gi)).toHaveLength(1)
  })
}

test('on paper there is only the summary', async ({ page }) => {
  await openSaved(page, '/#/result', { session: longest })
  await expect(heading(page)).toBeVisible()
  await page.emulateMedia({ media: 'print' })
  await expect(heading(page)).toBeHidden()
  await expect(page.getByRole('button')).toHaveCount(0)
  await expect(page.getByRole('navigation')).toBeHidden()
  const text = (await pageText(page)).trim()
  expect(text).toMatch(/^Reading Check, notes from /)
  expect(text).toMatch(/Please don’t use it as a test result\.$/)
})

test('the notes can be copied as text', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await openSaved(page, '/#/result', { session: longest })
  await button(page, 'Copy as text').click()
  await expect(page.getByText('Copied', { exact: true })).toBeVisible()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  expect(copied).toMatch(/^Reading Check, notes from /)
  expect(copied).toContain('It is worth talking to someone about your reading.')
  expect(copied).toContain('None of the 8 right')
})
