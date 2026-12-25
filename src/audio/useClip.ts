import { useCallback, useSyncExternalStore } from 'react'
import { clipState, playClip, subscribeToClips, type ClipEnd, type ClipState } from './clips'

/** One spoken clip from public/audio. `play` answers how the playing ended. */
export function useClip(name: string | undefined): {
  play: () => Promise<ClipEnd>
  state: ClipState
} {
  const state = useSyncExternalStore(subscribeToClips, () => clipState(name))
  const play = useCallback(
    () => (name === undefined ? Promise.resolve<ClipEnd>('failed') : playClip(name)),
    [name],
  )
  return { play, state }
}
