import { expect, test } from 'vitest'
import { createStopwatch } from './stopwatch'

const setup = () => {
  const clock = { time: 1_000 }
  return { clock, watch: createStopwatch(() => clock.time) }
}

test('leaves out the time while it is stopped', () => {
  const { clock, watch } = setup()
  watch.start()
  clock.time += 300
  watch.stop()
  clock.time += 5_000
  expect(watch.elapsed()).toBe(300)
  watch.start()
  clock.time += 200
  expect(watch.elapsed()).toBe(500)
})

test('a second start or stop changes nothing', () => {
  const { clock, watch } = setup()
  watch.stop()
  watch.start()
  clock.time += 100
  watch.start()
  clock.time += 100
  watch.stop()
  watch.stop()
  expect(watch.elapsed()).toBe(200)
})

test('reset starts from nothing', () => {
  const { clock, watch } = setup()
  watch.start()
  clock.time += 100
  watch.reset()
  clock.time += 100
  expect(watch.elapsed()).toBe(0)
})
