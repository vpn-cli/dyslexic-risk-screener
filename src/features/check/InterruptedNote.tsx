import styles from './check.module.css'

export function InterruptedNote({ what }: { what: string }) {
  return (
    <p className={styles.note}>
      You paused, opened the settings or left the page, so the time no longer counts. {what}
    </p>
  )
}
