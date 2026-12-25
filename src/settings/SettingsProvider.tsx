import {
  createContext,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { onOtherTab } from '../app/otherTab'
import { applySettings, defaults, type ReadingSettings } from './settings'
import { loadSettings, saveSettings, storageKey } from './storage'

interface SettingsContextValue {
  settings: ReadingSettings
  change: (part: Partial<ReadingSettings>) => void
  /** Back to the defaults, and nothing left in storage. */
  reset: () => void
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
const subscribeToDark = (listener: () => void) => {
  darkQuery.addEventListener('change', listener)
  return () => darkQuery.removeEventListener('change', listener)
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(loadSettings)
  const prefersDark = useSyncExternalStore(subscribeToDark, () => darkQuery.matches)

  useLayoutEffect(() => applySettings(settings, prefersDark), [settings, prefersDark])

  useEffect(() => onOtherTab(storageKey, () => setSettings(loadSettings())), [])

  const change = useCallback(
    (part: Partial<ReadingSettings>) => {
      const next = { ...settings, ...part }
      setSettings(next)
      saveSettings(next)
    },
    [settings],
  )
  const reset = useCallback(() => {
    setSettings(defaults)
    saveSettings(null)
  }, [])

  const value = useMemo(() => ({ settings, change, reset }), [settings, change, reset])
  return <SettingsContext value={value}>{children}</SettingsContext>
}

export function useSettings(): SettingsContextValue {
  const value = use(SettingsContext)
  if (!value) throw new Error('useSettings needs a SettingsProvider above it')
  return value
}
