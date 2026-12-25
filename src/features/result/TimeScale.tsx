import { Fragment, type CSSProperties } from 'react'
import { Glyph } from './Glyph'
import { isBeyond, placeOn, type Scale } from './scales'
import { SourceLink } from '../../ui/SourceLink'
import styles from './TimeScale.module.css'
import { beyondTheEnd } from './wording'

const at = (place: number) => ({ '--at': place }) as CSSProperties

/**
 * The person's mark stands above the line and the published ones below it, so they never
 * cover each other. The labels are a list, which can wrap but not overlap, and which says
 * everything that the line shows.
 */
export function TimeScale({ scale }: { scale: Scale }) {
  const { you, points, range, ends, note, sources } = scale
  return (
    <div className={styles.scale}>
      <div aria-hidden="true">
        <div className={styles.track}>
          <span className={`${styles.mark} ${styles.above}`} style={at(placeOn(scale, you.value))}>
            <Glyph name="you" />
          </span>
          {range && (
            <span
              className={styles.range}
              style={
                {
                  '--at': placeOn(scale, range.from),
                  '--until': placeOn(scale, range.to),
                } as CSSProperties
              }
            />
          )}
          {points.map(({ glyph, value, label }) => (
            <span
              key={label}
              className={`${styles.mark} ${styles.below}`}
              style={at(placeOn(scale, value))}
            >
              <Glyph name={glyph} />
            </span>
          ))}
        </div>
        <div className={styles.ends}>
          {ends.map((end) => (
            <span key={end}>{end}</span>
          ))}
        </div>
      </div>
      <ul className={styles.labels}>
        <li className={styles.you}>
          <Glyph name="you" />
          <span>{you.label}</span>
        </li>
        {points.map(({ glyph, label }) => (
          <li key={label}>
            <Glyph name={glyph} />
            <span>{label}</span>
          </li>
        ))}
        {range && (
          <li>
            <Glyph name="range" />
            <span>{range.label}</span>
          </li>
        )}
      </ul>
      {isBeyond(scale) && <p>{beyondTheEnd}</p>}
      <p>
        {note} Published values:{' '}
        {sources.map((id, index) => (
          <Fragment key={id}>
            {index > 0 && ' and '}
            <SourceLink id={id} />
          </Fragment>
        ))}
        .
      </p>
    </div>
  )
}
