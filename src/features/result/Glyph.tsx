import type { ReactNode } from 'react'
import type { Mark } from '../../scoring/types'
import styles from './Glyph.module.css'

/** Marks for answers, then marks for the time lines. The shape carries the meaning, not the colour. */
export type GlyphName = Mark | 'you' | 'average' | 'second' | 'dyslexia' | 'range'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 3 }

const shapes: Record<GlyphName, ReactNode> = {
  right: <circle cx="12" cy="12" r="8" fill="currentColor" />,
  wrong: <circle cx="12" cy="12" r="7" {...stroke} />,
  unsure: <path d="M6 12h12" {...stroke} strokeLinecap="round" />,
  skipped: <circle cx="12" cy="12" r="2.5" fill="currentColor" />,
  you: <path d="M4 5h16l-8 15z" fill="currentColor" />,
  average: <path d="M12 3v18" {...stroke} />,
  second: <path d="M12 3v7M12 14v7" {...stroke} />,
  dyslexia: <path d="M12 4l8 8-8 8-8-8z" {...stroke} />,
  range: <path d="M1 12h22" {...stroke} strokeWidth="6" />,
}

export function Glyph({ name }: { name: GlyphName }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.glyph} aria-hidden="true" focusable="false">
      {shapes[name]}
    </svg>
  )
}
