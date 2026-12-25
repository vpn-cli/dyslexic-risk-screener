import { AxeBuilder } from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, test } from './helpers'
import { screens, show } from './screens'

const rules = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

async function violations(page: Page): Promise<string[]> {
  const { violations: found } = await new AxeBuilder({ page }).withTags(rules).analyze()
  return found.flatMap(({ id, help, nodes }) =>
    nodes.map(({ target }) => `${id} (${help}): ${target.join(' ')}`),
  )
}

for (const screen of screens) {
  test(`no axe violations and one h1: ${screen.name}`, async ({ page }) => {
    // Without motion no colour is caught halfway through a change.
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
    await show(page, screen)
    await expect(page.locator('h1:visible')).toHaveCount(1)
    await expect(page.locator('html')).toHaveAttribute('data-paper', 'plain')
    expect(await violations(page)).toEqual([])

    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
    await expect(page.locator('html')).toHaveAttribute('data-paper', 'night')
    expect(await violations(page)).toEqual([])
  })
}
