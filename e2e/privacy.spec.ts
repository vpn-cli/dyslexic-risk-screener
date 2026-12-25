import { button, expect, expectHeading, openSaved, startCheck, test, walk } from './helpers'
import { allRight, finishedBy } from './people'

test('nothing leaves the device during a visit to every page', async ({ page, context, baseURL }) => {
  const outside: string[] = []
  context.on('request', (request) => {
    const url = new URL(request.url())
    const local = url.protocol === 'blob:' || url.protocol === 'data:' || url.origin === baseURL
    if (!local) outside.push(request.url())
  })
  const problems: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text())
  })
  page.on('pageerror', (error) => problems.push(error.message))
  await page.exposeFunction('reportViolation', (what: string) => {
    problems.push(what)
  })
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', ({ violatedDirective, blockedURI }) => {
      const report: unknown = Reflect.get(window, 'reportViolation')
      if (typeof report === 'function') report(`${violatedDirective} blocked ${blockedURI}`)
    })
  })

  await startCheck(page)
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute(
    'content',
    /connect-src 'self'(;|$)/,
  )
  await walk(page, allRight)
  await expectHeading(page, 'Nothing stood out today')
  for (const name of ['Get help', 'How it works', 'Reading settings']) {
    await page.getByRole('navigation').getByRole('link', { name }).click()
    await expectHeading(page, name)
  }
  // Every font is a file of its own that is only loaded when it is picked.
  for (const font of ['Lexend', 'OpenDyslexic']) {
    await page.getByRole('radio', { name: font, exact: true }).check()
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
  }

  expect(outside).toEqual([])
  expect(problems).toEqual([])
  expect(await context.cookies()).toEqual([])
})

test('"Delete everything" leaves nothing behind', async ({ page }) => {
  await openSaved(page, '/#/settings', { session: finishedBy(allRight) })
  await button(page, 'Larger text').click()
  const kept = () => page.evaluate(() => localStorage.length)
  await expect.poll(kept).toBe(2)

  await page.getByRole('link', { name: 'How it works' }).click()
  await button(page, 'Delete everything on this device').click()
  await button(page.getByRole('dialog'), 'Delete everything').click()
  await expect(page.getByText('Deleted. Your answers, times and settings are gone')).toBeVisible()
  await expect.poll(kept).toBe(0)

  await page.reload()
  await page.getByRole('link', { name: 'Reading Check', exact: true }).click()
  await expect(button(page, 'Start the check')).toBeVisible()
  expect(await kept()).toBe(0)
})
