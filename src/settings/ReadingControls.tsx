import { useId, type ReactNode } from 'react'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import styles from './ReadingControls.module.css'
import { fonts, papers, ranges, type FontId, type PaperId } from './settings'
import { useSettings } from './SettingsProvider'

type StepperId = keyof typeof ranges

interface Stepper {
  id: StepperId
  label: string
  less: string
  more: string
  show: (value: number) => string
}

const letterWords = ['A little wider', 'A little wider', 'Wider', 'Wider', 'Much wider', 'Much wider']

/** The step is part of the text, so that every press of a button changes what is read out. */
function showLetter(value: number): string {
  const step = Math.round(value / ranges.letter.step)
  const word = letterWords[step - 1]
  return word ? `${word}, step ${step} of ${letterWords.length}` : 'Normal'
}

const steppers: readonly Stepper[] = [
  {
    id: 'size',
    label: 'Text size',
    less: 'Smaller text',
    more: 'Larger text',
    show: String,
  },
  {
    id: 'line',
    label: 'Space between lines',
    less: 'Less space between lines',
    more: 'More space between lines',
    show: (value) => value.toFixed(1),
  },
  {
    id: 'letter',
    label: 'Space between letters',
    less: 'Less space between letters',
    more: 'More space between letters',
    show: showLetter,
  },
  {
    id: 'measure',
    label: 'Longest line',
    less: 'Shorter lines',
    more: 'Longer lines',
    show: (value) => `${value} letters`,
  },
]

/** The nearest step inside the range, without the 1.7000000000000002 of adding fractions. */
function snap(value: number, id: StepperId): number {
  const { min, max, step } = ranges[id]
  const onStep = min + Math.round((value - min) / step) * step
  return Number(Math.min(max, Math.max(min, onStep)).toFixed(2))
}

const fontIds = Object.keys(fonts) as FontId[]
const paperIds = Object.keys(papers) as PaperId[]

export function ReadingControls() {
  const { settings, change, reset } = useSettings()
  const id = useId()

  return (
    <div className={styles.controls}>
      <fieldset>
        <legend className={styles.name}>Font</legend>
        <div className={styles.fonts}>
          {fontIds.map((font) => (
            <label
              key={font}
              htmlFor={`${id}-${font}`}
              className={styles.choice}
              style={{ fontFamily: fonts[font].stack }}
            >
              <input
                id={`${id}-${font}`}
                type="radio"
                name={`${id}-font`}
                checked={settings.font === font}
                onChange={() => change({ font })}
              />
              {fonts[font].label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={styles.name}>Paper</legend>
        <div className={styles.papers}>
          <div className={styles.swatch}>
            <label htmlFor={`${id}-auto`} className={styles.choice}>
              <input
                id={`${id}-auto`}
                type="radio"
                name={`${id}-paper`}
                checked={settings.paper === 'auto'}
                onChange={() => change({ paper: 'auto' })}
              />
              Same as my device
            </label>
          </div>
          {paperIds.map((paper) => (
            <div key={paper} className={styles.swatch}>
              <label htmlFor={`${id}-${paper}`} className={styles.choice} data-paper={paper}>
                <input
                  id={`${id}-${paper}`}
                  type="radio"
                  name={`${id}-paper`}
                  checked={settings.paper === paper}
                  onChange={() => change({ paper })}
                />
                {papers[paper]}
              </label>
            </div>
          ))}
        </div>
      </fieldset>

      {steppers.map((stepper) => (
        <StepperRow
          key={stepper.id}
          stepper={stepper}
          value={settings[stepper.id]}
          onChange={(value) => {
            const part: Partial<Record<StepperId, number>> = { [stepper.id]: value }
            change(part)
          }}
        />
      ))}

      <div>
        <label htmlFor={`${id}-ruler`} className={styles.choice}>
          <input
            id={`${id}-ruler`}
            type="checkbox"
            aria-describedby={`${id}-ruler-note`}
            checked={settings.ruler}
            onChange={(event) => change({ ruler: event.target.checked })}
          />
          <span className={styles.name}>Reading ruler</span>
        </label>
        <p id={`${id}-ruler-note`} className={styles.note}>
          Keeps three lines clear and dims the rest. It follows your mouse, your finger or the
          keyboard.
        </p>
      </div>

      <div>
        <Button onClick={reset}>Back to the standard settings</Button>
      </div>
    </div>
  )
}

function StepperRow({
  stepper,
  value,
  onChange,
}: {
  stepper: Stepper
  value: number
  onChange: (value: number) => void
}) {
  const id = useId()
  const { min, max, step } = ranges[stepper.id]
  const set = (next: number) => {
    const snapped = snap(next, stepper.id)
    if (snapped !== value) onChange(snapped)
  }

  return (
    <div>
      <div className={styles.head}>
        <label htmlFor={id} className={styles.name}>
          {stepper.label}
        </label>
        <output htmlFor={id}>{stepper.show(value)}</output>
      </div>
      <div className={styles.stepper}>
        <StepButton
          label={stepper.less}
          atEnd={value <= min}
          onClick={() => set(value - step)}
        >
          <Icon name="minus" />
        </StepButton>
        <input
          id={id}
          type="range"
          className={styles.range}
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={stepper.show(value)}
          onChange={(event) => set(event.target.valueAsNumber)}
        />
        <StepButton
          label={stepper.more}
          atEnd={value >= max}
          onClick={() => set(value + step)}
        >
          <Icon name="plus" />
        </StepButton>
      </div>
    </div>
  )
}

/** aria-disabled, because a button that is really disabled would drop the keyboard focus. */
function StepButton({
  label,
  atEnd,
  onClick,
  children,
}: {
  label: string
  atEnd: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Button className={styles.step} aria-label={label} aria-disabled={atEnd} onClick={onClick}>
      {children}
    </Button>
  )
}
