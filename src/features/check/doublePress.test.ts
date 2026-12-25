import { describe, expect, it } from 'vitest'
import { doublePressCheck, doubleTapMs, type Press } from './doublePress'

/** What the check says about these presses, one after the other. */
const rests = (...presses: readonly Press[]) => presses.map(doublePressCheck())
const tap = (timeStamp: number): Press => ({ detail: 1, timeStamp, touch: true })
const click = (timeStamp: number, detail = 1): Press => ({ detail, timeStamp, touch: false })

describe('doublePressCheck', () => {
  it('finds the second tap, which Safari calls a first one', () => {
    expect(rests(tap(0), tap(150))).toEqual([false, true])
  })

  it('takes two taps that are far enough apart as two', () => {
    expect(rests(tap(0), tap(doubleTapMs - 1))).toEqual([false, true])
    expect(rests(tap(0), tap(doubleTapMs))).toEqual([false, false])
  })

  it('lets nothing through while somebody keeps tapping', () => {
    expect(rests(tap(0), tap(250), tap(500), tap(750), tap(1_500))).toEqual([false, true, true, true, false])
  })

  it('knows the second click of a double click by its count', () => {
    expect(rests(click(0), click(150, 2))).toEqual([false, true])
  })

  it('never holds back a key or two single clicks of a mouse', () => {
    expect(rests(tap(0), click(50, 0), click(100, 0))).toEqual([false, false, false])
    expect(rests(click(0), click(100))).toEqual([false, false])
  })
})
