import { parseSettings, type ReadingSettings } from './settings'

const key = 'reading-check.settings'

export function loadSettings(): ReadingSettings {
  try {
    return parseSettings(JSON.parse(localStorage.getItem(key) ?? 'null'))
  } catch {
    return parseSettings(null)
  }
}

export function saveSettings(settings: ReadingSettings | null): void {
  try {
    if (settings) localStorage.setItem(key, JSON.stringify(settings))
    else localStorage.removeItem(key)
  } catch {
    // Without storage the settings last until the page is closed.
  }
}
