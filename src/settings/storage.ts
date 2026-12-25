import { parseSettings, type ReadingSettings } from './settings'

export const storageKey = 'reading-check.settings'

export function loadSettings(): ReadingSettings {
  try {
    return parseSettings(JSON.parse(localStorage.getItem(storageKey) ?? 'null'))
  } catch {
    return parseSettings(null)
  }
}

export function saveSettings(settings: ReadingSettings | null): void {
  try {
    if (settings) localStorage.setItem(storageKey, JSON.stringify(settings))
    else localStorage.removeItem(storageKey)
  } catch {
    // Without storage the settings last until the page is closed.
  }
}
