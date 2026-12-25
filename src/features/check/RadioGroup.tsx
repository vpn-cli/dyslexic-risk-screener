import { useId } from 'react'
import styles from './RadioGroup.module.css'

export function RadioGroup<Value extends string>({
  name,
  legend,
  choices,
  value,
  onChange,
  problem,
}: {
  name: string
  legend: string
  choices: readonly { value: Value; label: string; note?: string }[]
  value: Value | undefined
  onChange: (value: Value) => void
  /** What is missing. Shown and read out. */
  problem: string | undefined
}) {
  const id = useId()
  return (
    <fieldset className={styles.group} aria-describedby={problem && `${id}-problem`}>
      <legend className={styles.legend}>{legend}</legend>
      {problem && (
        <p id={`${id}-problem`} role="alert" className={styles.problem}>
          {problem}
        </p>
      )}
      {choices.map((choice) => (
        <label key={choice.value} className={styles.choice} htmlFor={`${id}-${choice.value}`}>
          <input
            id={`${id}-${choice.value}`}
            type="radio"
            name={name}
            value={choice.value}
            checked={value === choice.value}
            onChange={() => onChange(choice.value)}
          />
          <span>
            {choice.label}
            {choice.note && <span className={styles.note}>{choice.note}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
