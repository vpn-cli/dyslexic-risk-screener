import type { Page } from '@playwright/test'
import { button, expect, openSaved, test } from './helpers'

const sample = (page: Page) =>
  page.getByRole('region', { name: 'Try it here' }).getByRole('paragraph').first()
const styleOf = (page: Page, property: string) =>
  sample(page).evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)
const pick = (name: string) => (page: Page) => page.getByRole('radio', { name, exact: true }).check()
const press = (name: string) => (page: Page) => button(page, name).click()

const controls = [
  { name: 'text size', act: press('Larger text'), property: 'font-size', expected: /^19px/ },
  { name: 'smaller text', act: press('Smaller text'), property: 'font-size', expected: /^17px/ },
  { name: 'lines', act: press('More space between lines'), property: 'line-height', expected: /^30\.[56]/ },
  { name: 'letters', act: press('More space between letters'), property: 'letter-spacing', expected: /^0\.3/ },
  { name: 'words', act: press('More space between letters'), property: 'word-spacing', expected: /^1\.0/ },
  { name: 'font', act: pick('Lexend'), property: 'font-family', expected: /^"?Lexend/ },
] as const

for (const { name, act, property, expected } of controls) {
  test(`${name}: the sample changes and stays so after a reload`, async ({ page }) => {
    await page.goto('/#/settings')
    expect(await styleOf(page, property)).not.toMatch(expected)
    await act(page)
    await expect.poll(() => styleOf(page, property)).toMatch(expected)
    await page.reload()
    await expect.poll(() => styleOf(page, property)).toMatch(expected)
  })
}

test('the longest line gets shorter', async ({ page }) => {
  await page.goto('/#/settings')
  const longest = async () => Number.parseFloat(await styleOf(page, 'max-width'))
  const before = await longest()
  await button(page, 'Shorter lines').click()
  await expect.poll(longest).toBeLessThan(before)
})

test('the paper changes the whole page and stays so after a reload', async ({ page }) => {
  const body = page.locator('body')
  await page.goto('/#/settings')
  await pick('Butter')(page)
  await expect(body).toHaveCSS('background-color', 'rgb(251, 240, 201)')
  await page.reload()
  await expect(body).toHaveCSS('background-color', 'rgb(251, 240, 201)')
})

test('the sliders work with the arrow keys', async ({ page }) => {
  await page.goto('/#/settings')
  await page.getByRole('slider', { name: 'Text size' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect.poll(() => styleOf(page, 'font-size')).toBe('19px')
})

test('one button goes back to the standard settings', async ({ page }) => {
  await page.goto('/#/settings')
  await button(page, 'Larger text').click()
  await pick('Lexend')(page)
  await expect.poll(() => styleOf(page, 'font-size')).toBe('19px')
  await button(page, 'Back to the standard settings').click()
  await expect.poll(() => styleOf(page, 'font-size')).toBe('18px')
  await expect(page.getByRole('radio', { name: 'Atkinson Hyperlegible' })).toBeChecked()
})

test('a dark device gets the night paper, until another one is picked', async ({ page }) => {
  const paper = page.locator('html')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/#/settings')
  await expect(paper).toHaveAttribute('data-paper', 'night')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(paper).toHaveAttribute('data-paper', 'plain')
  await page.emulateMedia({ colorScheme: 'dark' })
  await pick('Leaf')(page)
  await expect(paper).toHaveAttribute('data-paper', 'leaf')
})

test('the ruler follows the mouse and is not printed', async ({ page }) => {
  await openSaved(page, '/#/settings')
  await page.getByRole('checkbox', { name: 'Reading ruler' }).check()
  // The ruler is only decoration for assistive technology, so it has no role to find it by.
  const clear = page.locator('#root > [aria-hidden="true"] > div')
  const middle = async () => {
    const box = await clear.boundingBox()
    return box ? box.y + box.height / 2 : Number.NaN
  }
  for (const y of [250, 450]) {
    await page.mouse.move(150, y)
    await expect.poll(async () => Math.abs((await middle()) - y)).toBeLessThan(3)
  }
  await page.emulateMedia({ media: 'print' })
  await expect(clear).toBeHidden()
})
