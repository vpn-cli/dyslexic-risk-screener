import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { newSession, sessionReducer, type Session, type SessionAction } from './session'
import { loadSession, saveSession } from './storage'

interface SessionContextValue {
  /** Null until the person starts, and after "Delete everything". */
  session: Session | null
  start: () => void
  dispatch: (action: SessionAction) => void
  clear: () => void
}

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(loadSession)

  useEffect(() => saveSession(session), [session])

  const start = useCallback(() => setSession(newSession(new Date().toISOString())), [])
  const clear = useCallback(() => setSession(null), [])
  const dispatch = useCallback(
    (action: SessionAction) =>
      setSession((current) => (current ? sessionReducer(current, action) : current)),
    [],
  )

  const value = useMemo(() => ({ session, start, dispatch, clear }), [session, start, dispatch, clear])
  return <SessionContext value={value}>{children}</SessionContext>
}

export function useSession(): SessionContextValue {
  const value = use(SessionContext)
  if (!value) throw new Error('useSession needs a SessionProvider above it')
  return value
}
