import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { onOtherTab } from '../app/otherTab'
import { newSession, sessionReducer, type Session, type SessionAction } from './session'
import { canKeep, loadSession, saveSession, storageKey } from './storage'

interface SessionContextValue {
  /** Null until the person starts, and after "Delete everything". */
  session: Session | null
  start: () => void
  dispatch: (action: SessionAction) => void
  clear: () => void
  /** False when this browser stores nothing, so the answers are gone after a reload. */
  kept: boolean
}

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(loadSession)

  const [kept] = useState(canKeep)

  useEffect(() => saveSession(session), [session])
  // Two open tabs show the same check. Without this the older one would write over the newer.
  useEffect(() => onOtherTab(storageKey, () => setSession(loadSession())), [])

  const start = useCallback(() => setSession(newSession()), [])
  const clear = useCallback(() => setSession(null), [])
  const dispatch = useCallback(
    (action: SessionAction) =>
      setSession((current) => (current ? sessionReducer(current, action) : current)),
    [],
  )

  const value = useMemo(
    () => ({ session, start, dispatch, clear, kept }),
    [session, start, dispatch, clear, kept],
  )
  return <SessionContext value={value}>{children}</SessionContext>
}

export function useSession(): SessionContextValue {
  const value = use(SessionContext)
  if (!value) throw new Error('useSession needs a SessionProvider above it')
  return value
}
