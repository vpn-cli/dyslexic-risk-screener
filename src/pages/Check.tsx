import { useEffect } from 'react'
import { pages } from '../app/router'
import { preloadClips } from '../audio/clips'
import { CheckFlow } from '../features/check/CheckFlow'
import { allClips } from '../features/check/items'
import { useSession } from '../session/SessionProvider'

export function Check() {
  const { session, start } = useSession()
  const at = session?.place.at
  const needsSound = session?.sound !== 'off'

  useEffect(() => {
    if (at === undefined) start()
    // Replaces this entry, so that Back from the result does not bounce straight to it again.
    if (at === 'finished') window.location.replace(pages.result)
  }, [at, start])

  useEffect(() => {
    if (needsSound) preloadClips(allClips)
  }, [needsSound])

  if (!session || session.place.at === 'finished') return null
  return <CheckFlow place={session.place} sound={session.sound} />
}
