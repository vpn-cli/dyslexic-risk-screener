import styles from './NameLabel.module.css'

/** The title of the app, written on the four lines of a copybook label. */
export function NameLabel({
  title,
  rows,
}: {
  title: string
  rows: readonly { name: string; value: string }[]
}) {
  return (
    <div className={styles.label}>
      <h1 className={styles.title} tabIndex={-1}>
        <span>{title}</span>
      </h1>
      <dl className={styles.rows}>
        {rows.map(({ name, value }) => (
          <div key={name} className={styles.row}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
