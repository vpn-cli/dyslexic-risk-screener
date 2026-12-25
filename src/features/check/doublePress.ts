/** Two taps closer than this are one double tap. Nobody has read the next screen by then. */
export const doubleTapMs = 400

export interface Press {
  /** `detail` of the click: 0 for a key, 2 for the second click of a double click. */
  detail: number
  timeStamp: number
  touch: boolean
}

/**
 * Says of each press if it is the rest of a double one. Safari counts every tap as a first
 * click, so for a finger only the time can tell.
 */
export function doublePressCheck(): (press: Press) => boolean {
  let lastTap = -Infinity
  return ({ detail, timeStamp, touch }) => {
    if (detail > 1) return true
    if (detail === 0 || !touch) return false
    const isRest = timeStamp - lastTap < doubleTapMs
    lastTap = timeStamp
    return isRest
  }
}
