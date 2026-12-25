import { existsSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { allClips } from '../src/features/check/items'

test('every clip that a question names is in public/audio', () => {
  const missing = allClips.filter(
    (clip) => !existsSync(new URL(`../public/audio/${clip}.mp3`, import.meta.url)),
  )
  expect(missing).toEqual([])
})
