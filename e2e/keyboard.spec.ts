import type { Page } from '@playwright/test'
import {
  button,
  expect,
  expectHeading,
  heading,
  openSaved,
  stopClock,
  tabTo,
  test,
  walk,
  type Press,
} from './helpers'
import { allRight, sessionAt } from './people'

/** Goes to a button with Tab, sees where the focus is, and takes turns with Enter and Space. */
function withKeys(page: Page): Press {
  let presses = 0
  return async (target) => {
    await tabTo(page, target)
    await expect(target).not.toHaveCSS('outline-style', 'none')
    presses += 1
    await page.keyboard.press(presses % 2 === 0 ? 'Enter' : 'Space')
  }
}

test('the whole check works with the keyboard alone', async ({ page }) => {
  test.setTimeout(120_000)
  const press = withKeys(page)
  await stopClock(page)
  await page.goto('/')
  await press(button(page, 'Start the check'))
  await expectHeading(page, 'Before you start')

  const asAChild = page.getByRole('radio', { name: /^As a child/ })
  const later = page.getByRole('radio', { name: /^Later/ })
  await tabTo(page, asAChild)
  await page.keyboard.press('Space')
  await expect(asAChild).toBeChecked()
  await page.keyboard.press('ArrowDown')
  await expect(later).toBeChecked()
  await page.keyboard.press('ArrowUp')
  await expect(asAChild).toBeChecked()
  await tabTo(page, page.getByRole('radio', { name: /^Yes/ }))
  await page.keyboard.press('Space')
  await press(button(page, 'Start'))

  // walk() also checks that the new heading has the focus after every answer.
  await walk(page, allRight, { press })
  await expectHeading(page, 'Nothing stood out today')
})

test('a missing answer in the setup gets the focus and a reason', async ({ page }) => {
  await openSaved(page, '/#/check')
  await button(page, 'Start').click()
  await expect(page.getByRole('alert')).toHaveText([
    'Please pick one of these before you start.',
    'Please say if you heard the sound. You can go on without it.',
  ])
  await expect(page.getByRole('radio', { name: /^As a child/ })).toBeFocused()
})

test('the skip link goes to the heading', async ({ page }) => {
  await page.goto('/#/about')
  await expect(heading(page)).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to the page' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expectHeading(page, 'How it works')
})

test('the dialog keeps the focus, closes with Escape and gives the focus back', async ({ page }) => {
  await openSaved(page, '/#/check', { session: sessionAt({ at: 'activity', activity: 'madeup', step: 0 }) })
  const opener = button(page, 'Reading settings')
  await tabTo(page, opener)
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Reading settings' })
  await expect(dialog).toBeVisible()

  for (let presses = 0; presses < 30; presses += 1) {
    await page.keyboard.press('Tab')
    // Between the last and the first control the focus is on the browser itself, so on the body.
    const inside = await dialog.evaluate(
      (element) =>
        document.activeElement === document.body || element.contains(document.activeElement),
    )
    expect(inside).toBe(true)
  }

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(opener).toBeFocused()
})
