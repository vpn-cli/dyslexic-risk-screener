import type { MouseEvent } from 'react'

/**
 * Every press brings the next screen, with a button in the same place. The second half of a
 * double press must not press that one too.
 */
export const singlePress = (action: () => void) => (event: MouseEvent) => {
  if (event.detail < 2) action()
}
