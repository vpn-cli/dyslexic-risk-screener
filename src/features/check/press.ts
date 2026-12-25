import type { MouseEvent } from 'react'

/**
 * Every answer brings the next question to the same place on the screen. The second half
 * of a double press must not answer that one too.
 */
export const singlePress = (action: () => void) => (event: MouseEvent) => {
  if (event.detail < 2) action()
}
