import { allClips } from '../src/features/check/items'
import {
  button,
  clipFiles,
  expect,
  expectHeading,
  openSaved,
  resultOf,
  serveClips,
  startCheck,
  test,
  titleOf,
  walk,
} from './helpers'
import { allRight, sessionAt } from './people'

test('without sound there are 5 activities and the result says why', async ({ page }) => {
  await startCheck(page, 'off')
  await expect(page.getByText('Activity 1 of 5')).toBeVisible()
  await walk(page, allRight, { sound: 'off' })
  await expectHeading(page, 'Nothing stood out today')
  await expect(
    resultOf(page, 'listen').getByText('There was no sound, so this one was left out.'),
  ).toBeVisible()
})

test('a clip that does not load can be skipped', async ({ page }) => {
  await page.route(clipFiles, (route) => route.abort())
  // Safari's player fetches a clip itself, past the route above, so it gets an address without a server.
  await page.addInitScript(() => {
    const { prototype } = HTMLMediaElement
    const src = Object.getOwnPropertyDescriptor(prototype, 'src')
    Object.defineProperty(prototype, 'src', {
      ...src,
      set(address: string) {
        src?.set?.call(this, `http://127.0.0.1:9${address}`)
      },
    })
  })
  await openSaved(page, '/#/check', { session: sessionAt({ at: 'activity', activity: 'listen', step: 0 }) })
  // After a reload Safari wants a press before it tries any sound.
  await page.getByRole('button', { name: /^(Play the sound|Play again|Try again)$/ }).click()
  await expect(page.getByText('The sound did not play.', { exact: true })).toBeVisible()
  await expect(button(page, 'Try again')).toBeVisible()
  await button(page, 'Skip this activity').click()
  await expectHeading(page, titleOf('reading'))
  await button(page, 'Skip this activity').click()
  await expect(
    resultOf(page, 'listen').getByText('There was no sound, so this one was left out.'),
  ).toBeVisible()
})

test('the check goes on when the connection is lost', async ({ page, context }) => {
  // Short clips, so that they also come to their end.
  await serveClips(page, 0.05)
  const loaded = new Set<string>()
  page.on('requestfinished', (request) => {
    if (request.url().endsWith('.mp3')) loaded.add(request.url())
  })
  await startCheck(page)
  await expect.poll(() => loaded.size).toBe(new Set(allClips).size)

  await context.setOffline(true)
  // The route above would still answer, so it has to fail too.
  await page.route(clipFiles, (route) => route.abort('internetdisconnected'))
  await walk(page, allRight)
  await expectHeading(page, 'Nothing stood out today')
})
