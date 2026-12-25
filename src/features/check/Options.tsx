import type { Option } from '../../content/activities'
import { Icon } from '../../ui/Icon'
import styles from './Options.module.css'
import { singlePress } from './press'

/** Three large answers. `chosen` marks the one that was picked before. */
export function Options({
  options,
  chosen,
  large = false,
  onChoose,
}: {
  options: readonly Option[]
  chosen: string | undefined
  /** For made-up words, where the answer itself is the thing to read. */
  large?: boolean
  onChoose: (id: string) => void
}) {
  return (
    <div className={styles.options}>
      {options.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={large ? `${styles.option} ${styles.large}` : styles.option}
          aria-pressed={chosen === undefined ? undefined : chosen === id}
          onClick={singlePress(() => onChoose(id))}
        >
          {label}
          {chosen === id && <Icon name="check" />}
        </button>
      ))}
    </div>
  )
}
