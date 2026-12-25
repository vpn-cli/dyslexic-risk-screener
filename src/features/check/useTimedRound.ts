import { useEffect, useState } from 'react'
import { useFlow } from './flow'
import { useStopwatch } from './useStopwatch'

type Phase = 'ready' | 'running' | 'interrupted'

/**
 * A round against the clock. A time with a break in it means nothing, so a pause, the
 * settings or a hidden page throws the round away, and it waits to be started again.
 */
export function useTimedRound() {
  const flow = useFlow()
  const [phase, setPhase] = useState<Phase>('ready')
  const running = phase === 'running'
  const watch = useStopwatch(running)

  if (running && flow !== 'going') setPhase('interrupted')

  useEffect(() => {
    if (!running) return
    const interrupt = () => {
      if (document.hidden) setPhase('interrupted')
    }
    document.addEventListener('visibilitychange', interrupt)
    return () => document.removeEventListener('visibilitychange', interrupt)
  }, [running])

  const begin = () => {
    watch.reset()
    setPhase('running')
  }
  return { phase, begin, elapsed: watch.elapsed }
}
