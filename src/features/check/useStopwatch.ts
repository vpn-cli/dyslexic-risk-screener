import { useEffect, useState } from 'react'
import { createStopwatch, type Stopwatch } from './stopwatch'

/** Counts while `running` is true and the page is visible. Read `elapsed()` in event handlers. */
export function useStopwatch(running: boolean): Stopwatch {
  const [watch] = useState(() => createStopwatch())

  useEffect(() => {
    if (!running) return
    const follow = () => (document.hidden ? watch.stop() : watch.start())
    follow()
    document.addEventListener('visibilitychange', follow)
    return () => {
      document.removeEventListener('visibilitychange', follow)
      watch.stop()
    }
  }, [running, watch])

  return watch
}
