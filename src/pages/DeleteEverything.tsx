import { useState } from 'react'
import { useSession } from '../session/SessionProvider'
import { useSettings } from '../settings/SettingsProvider'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { Icon } from '../ui/Icon'
import styles from './About.module.css'

export function DeleteEverything() {
  const { clear } = useSession()
  const { reset } = useSettings()
  const [asking, setAsking] = useState(false)
  const [deleted, setDeleted] = useState(false)

  const ask = () => {
    setDeleted(false)
    setAsking(true)
  }
  const deleteNow = () => {
    clear()
    reset()
    setAsking(false)
    setDeleted(true)
  }

  return (
    <div>
      <Button onClick={ask}>
        <Icon name="trash" />
        Delete everything on this device
      </Button>
      <p className={styles.message} aria-live="polite">
        {deleted && 'Deleted. Your answers, times and settings are gone from this browser.'}
      </p>
      <Dialog
        open={asking}
        title="Delete everything?"
        closeLabel="Cancel"
        onClose={() => setAsking(false)}
      >
        <div className={styles.text}>
          <p>
            This deletes your answers, your result and your reading settings from this browser. You
            cannot get them back.
          </p>
          <div>
            <Button look="primary" onClick={deleteNow}>
              Delete everything
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}
