import type { MouseEvent } from 'react'
import { doublePressCheck } from './doublePress'

const isRest = doublePressCheck()

// Safari says "mouse" in the click after a tap. Only the press before it knows better.
let touch = false
window.addEventListener(
  'pointerdown',
  ({ pointerType }) => {
    touch = pointerType === 'touch'
  },
  { capture: true },
)

/**
 * Every press brings the next screen, with a button in the same place. The second half of a
 * double press must not press that one too.
 */
export const singlePress = (action: () => void) => (event: MouseEvent) => {
  if (!isRest({ detail: event.detail, timeStamp: event.timeStamp, touch })) action()
}
