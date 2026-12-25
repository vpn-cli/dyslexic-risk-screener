export const fonts = {
  atkinson: {
    label: 'Atkinson Hyperlegible',
    stack: "'Atkinson Hyperlegible Next Variable', Verdana, sans-serif",
  },
  lexend: { label: 'Lexend', stack: "'Lexend Variable', Verdana, sans-serif" },
  verdana: { label: 'Verdana', stack: 'Verdana, Geneva, sans-serif' },
  opendyslexic: { label: 'OpenDyslexic', stack: "'OpenDyslexic', Verdana, sans-serif" },
} as const
export type FontId = keyof typeof fonts

export const papers = {
  plain: 'Plain',
  butter: 'Butter',
  sky: 'Sky',
  leaf: 'Leaf',
  night: 'Night',
} as const
export type PaperId = keyof typeof papers

export interface ReadingSettings {
  font: FontId
  /** Text size in px at a normal browser setting. */
  size: number
  /** Line height as a multiple of the text size. */
  line: number
  /** Extra space between letters, in em. The space between words grows with it. */
  letter: number
  /** Longest line, in characters. */
  measure: number
  /** `auto` follows the light or dark setting of the device. */
  paper: PaperId | 'auto'
  ruler: boolean
}

export const defaults: ReadingSettings = {
  font: 'atkinson',
  size: 18,
  line: 1.6,
  letter: 0,
  measure: 62,
  paper: 'auto',
  ruler: false,
}

interface Range {
  min: number
  max: number
  step: number
}
export const ranges = {
  size: { min: 16, max: 30, step: 1 },
  line: { min: 1.4, max: 2.2, step: 0.1 },
  letter: { min: 0, max: 0.12, step: 0.02 },
  measure: { min: 40, max: 76, step: 2 },
} as const satisfies Partial<Record<keyof ReadingSettings, Range>>

/** Wider letters without wider words slowed readers down (Galliussi et al. 2020), so both move. */
export const wordSpace = (letter: number) => letter * 3

/** Reads saved settings one by one, so one bad value never throws away the others. */
export function parseSettings(saved: unknown): ReadingSettings {
  if (typeof saved !== 'object' || saved === null) return defaults
  const value = saved as Partial<Record<keyof ReadingSettings, unknown>>
  const number = (key: keyof typeof ranges) => {
    const given = value[key]
    return typeof given === 'number' && Number.isFinite(given)
      ? Math.min(ranges[key].max, Math.max(ranges[key].min, given))
      : defaults[key]
  }
  const oneOf = <Id extends string>(given: unknown, known: Record<Id, unknown>): Id | undefined =>
    typeof given === 'string' && Object.hasOwn(known, given) ? (given as Id) : undefined
  return {
    font: oneOf(value.font, fonts) ?? defaults.font,
    size: number('size'),
    line: number('line'),
    letter: number('letter'),
    measure: number('measure'),
    paper: oneOf(value.paper, papers) ?? 'auto',
    ruler: value.ruler === true,
  }
}

/** Puts the settings on <html>. Every size, space and colour in the app comes from here. */
export function applySettings(settings: ReadingSettings, prefersDark: boolean): void {
  const root = document.documentElement
  // A percentage keeps the text size that people chose in their browser.
  root.style.fontSize = `${(settings.size / 16) * 100}%`
  root.style.setProperty('--font', fonts[settings.font].stack)
  root.style.setProperty('--line', String(settings.line))
  root.style.setProperty('--letter', `${settings.letter}em`)
  root.style.setProperty('--word', `${wordSpace(settings.letter)}em`)
  root.style.setProperty('--measure', `${settings.measure}ch`)
  root.dataset.paper = settings.paper === 'auto' ? (prefersDark ? 'night' : 'plain') : settings.paper
}
