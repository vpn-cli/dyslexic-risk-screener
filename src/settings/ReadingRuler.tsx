import { useEffect, useRef } from 'react'
import styles from './ReadingRuler.module.css'
import { useSettings } from './SettingsProvider'

/** Space between the fingertip and the window, so that the finger does not cover the line. */
const fingerGap = 24

export function ReadingRuler() {
  const { settings } = useSettings()
  return settings.ruler ? <Ruler /> : null
}

function Ruler() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ruler = ref.current
    if (!ruler) return
    let frame = 0
    /** Works out the middle of the window. It gets the height, and runs inside the frame. */
    let findMiddle: (height: number) => number = () => window.innerHeight * 0.35

    const draw = () => {
      frame = 0
      const height = ruler.offsetHeight
      const top = findMiddle(height) - height / 2
      const lowest = Math.max(0, window.innerHeight - height)
      ruler.style.transform = `translateY(${Math.min(lowest, Math.max(0, top))}px)`
    }
    const redraw = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const follow = (find: typeof findMiddle) => {
      findMiddle = find
      redraw()
    }
    const followFinger = (y: number) => follow((height) => y - fingerGap - height / 2)

    const onPointer = ({ clientY, pointerType }: PointerEvent) => {
      if (pointerType === 'touch') followFinger(clientY)
      else follow(() => clientY)
    }
    // Once a finger scrolls the page there are no more pointer events, only touch events.
    const onTouch = ({ touches }: TouchEvent) => {
      const finger = touches[0]
      if (finger) followFinger(finger.clientY)
    }
    const onFocus = ({ target }: FocusEvent) => {
      if (!(target instanceof Element) || !target.matches(':focus-visible')) return
      follow((height) => {
        const box = target.getBoundingClientRect()
        // Of a tall element, the first lines count.
        return box.top + Math.min(box.height, height) / 2
      })
    }

    draw()
    const passive = { passive: true }
    window.addEventListener('pointermove', onPointer, passive)
    window.addEventListener('pointerdown', onPointer, passive)
    window.addEventListener('touchmove', onTouch, passive)
    window.addEventListener('resize', redraw)
    document.addEventListener('focusin', onFocus)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('resize', redraw)
      document.removeEventListener('focusin', onFocus)
    }
  }, [])

  return (
    <div className={styles.ruler} aria-hidden="true">
      <div ref={ref} className={styles.window} />
    </div>
  )
}
