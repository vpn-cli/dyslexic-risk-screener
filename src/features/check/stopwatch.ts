export interface Stopwatch {
  start: () => void
  stop: () => void
  reset: () => void
  /** Time in ms while it was running, over all its runs. */
  elapsed: () => number
}

export function createStopwatch(now: () => number = () => performance.now()): Stopwatch {
  let earlier = 0
  let startedAt: number | null = null
  const elapsed = () => earlier + (startedAt === null ? 0 : now() - startedAt)
  return {
    start: () => {
      startedAt ??= now()
    },
    stop: () => {
      earlier = elapsed()
      startedAt = null
    },
    reset: () => {
      earlier = 0
      startedAt = null
    },
    elapsed,
  }
}
