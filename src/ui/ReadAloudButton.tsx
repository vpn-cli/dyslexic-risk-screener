import { useReadAloud } from '../audio/useReadAloud'
import { Button } from './Button'
import { Icon } from './Icon'

/** Reads the text aloud with a voice of the device. Without such a voice it says so instead. */
export function ReadAloudButton({ text }: { text: string }) {
  const { state, speaking, start, stop } = useReadAloud(text)

  if (state === 'waiting') return null
  if (state === 'none') {
    return <p>This browser has no English voice on this device, so it cannot read this aloud.</p>
  }
  return (
    <Button onClick={speaking ? stop : start}>
      <Icon name={speaking ? 'stop' : 'sound'} />
      {speaking ? 'Stop' : 'Listen'}
    </Button>
  )
}
