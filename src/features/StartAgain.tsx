import { useState } from 'react'
import { goTo } from '../app/router'
import { useSession } from '../session/SessionProvider'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'

/** Starting again throws answers away, so it asks first. */
export function StartAgain({ label, look }: { label: string; look?: 'primary' }) {
  const { start } = useSession()
  const [asking, setAsking] = useState(false)
  return (
    <>
      <Button look={look} onClick={() => setAsking(true)}>
        {label}
      </Button>
      <Dialog open={asking} title="Start again?" closeLabel="Cancel" onClose={() => setAsking(false)}>
        <p>This deletes the answers that are on this device now.</p>
        <Button
          look="primary"
          style={{ marginBlockStart: 'var(--space-6)' }}
          onClick={() => {
            start()
            goTo('check')
          }}
        >
          Delete them and start again
        </Button>
      </Dialog>
    </>
  )
}
