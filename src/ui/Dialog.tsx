import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Button } from './Button'
import styles from './Dialog.module.css'
import { Icon } from './Icon'

interface DialogProps {
  open: boolean
  title: string
  closeLabel?: string
  onClose: () => void
  children: ReactNode
}

/** The browser's own modal dialog: it keeps focus inside, closes on Escape and gives focus back. */
export function Dialog({ open, title, closeLabel = 'Close', onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog?.open) dialog?.showModal()
    if (!open && dialog?.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby={titleId} onClose={onClose}>
      <div className={styles.head}>
        <h2 id={titleId}>{title}</h2>
        <Button look="quiet" onClick={onClose}>
          <Icon name="close" />
          {closeLabel}
        </Button>
      </div>
      <div className={styles.body}>{open && children}</div>
    </dialog>
  )
}
