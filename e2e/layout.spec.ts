import type { Page } from '@playwright/test'
import { ranges, type ReadingSettings } from '../src/settings/settings'
import { button, expect, openSaved, test } from './helpers'
import { sessionAt } from './people'
import { screens, show } from './screens'

const largest = { size: ranges.size.max, letter: ranges.letter.max, line: ranges.line.max }
const looks = [
  { name: '360 px', width: 360, settings: {} },
  { name: '320 px', width: 320, settings: {} },
  { name: '360 px with the largest text', width: 360, settings: largest },
  {
    name: '360 px with the widest font and the largest text',
    width: 360,
    settings: { ...largest, font: 'opendyslexic' },
  },
] as const satisfies readonly { name: string; width: number; settings: Partial<ReadingSettings> }[]

/** Controls that are smaller than a finger needs, with their size. */
const smallTargets = (page: Page) =>
  page.evaluate(() => {
    const isAlone = (link: Element) =>
      link.closest('nav') !== null ||
      link.parentElement?.textContent?.trim() === link.textContent?.trim()
    const needed = (element: Element) => {
      if (element.matches('button')) return 44
      return element.matches('a') && !isAlone(element) ? 0 : 24
    }
    return [...document.querySelectorAll('button, a, summary, input[type="range"], label:has(input)')]
      .filter((element) => element.checkVisibility({ visibilityProperty: true }))
      .flatMap((element) => {
        const { width, height } = element.getBoundingClientRect()
        // Half a pixel is lost to rounding.
        if (Math.min(width, height) >= needed(element) - 0.5) return []
        const name = element.getAttribute('aria-label') ?? element.textContent?.trim()
        return [`${element.tagName} "${name}" is ${Math.round(width)} x ${Math.round(height)}`]
      })
  })

for (const screen of screens) {
  test(`fits on a small screen: ${screen.name}`, async ({ page }) => {
    for (const { name, width, settings } of looks) {
      await test.step(name, async () => {
        await page.setViewportSize({ width, height: 740 })
        await show(page, screen, settings)
        const { scrollWidth, clientWidth } = await page.evaluate(() => {
          const { scrollWidth: scroll, clientWidth: client } = document.documentElement
          return { scrollWidth: scroll, clientWidth: client }
        })
        // On a phone a page that is too wide also widens what the browser reports as its own width.
        expect(scrollWidth, `sideways scroll at ${name}`).toBeLessThanOrEqual(Math.min(clientWidth, width))
        expect(await smallTargets(page), `small targets at ${name}`).toEqual([])
      })
    }
  })
}

test('the numbers and Done fit on a phone held sideways', async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 360 })
  await openSaved(page, '/#/check', { session: sessionAt({ at: 'activity', activity: 'naming', step: 0 }) })
  await button(page, 'Show the numbers').click()
  for (const row of await page.getByRole('main').getByRole('listitem').all()) {
    await expect(row).toBeInViewport({ ratio: 1 })
  }
  await expect(button(page, 'Done')).toBeInViewport({ ratio: 1 })
})
