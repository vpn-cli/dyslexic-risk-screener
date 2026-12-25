import { pages } from '../app/router'
import { helpEntries, whoCanAssess, whoCanAssessSource, type HelpEntry } from '../content/help'
import { Page } from '../ui/Page'
import styles from './Help.module.css'

/** The oldest check counts for the whole list. */
const checkedOn = new Date(
  Math.min(...helpEntries.map(({ checked }) => new Date(`${checked}T12:00:00`).getTime())),
).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const inRegion = (wanted: HelpEntry['region']) =>
  helpEntries.filter(({ region }) => region === wanted)

export function Help() {
  return (
    <Page title="Get help">
      <h1 tabIndex={-1}>Get help</h1>
      <div className={styles.sections}>
        <section className={styles.section}>
          <h2>Who can assess</h2>
          <div className={styles.text}>
            <p>{whoCanAssess}</p>
            <p>
              Source:{' '}
              <a href={whoCanAssessSource.url} rel="noreferrer">
                {whoCanAssessSource.name}
              </a>
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <h2>In India</h2>
          <Places entries={inRegion('india')} />
        </section>
        <section className={styles.section}>
          <h2>In other countries</h2>
          <Places entries={inRegion('international')} />
        </section>
        <section className={styles.section}>
          <h2>What to take with you</h2>
          <ul>
            <li>
              The printed page from <a href={pages.result}>your result</a>.
            </li>
            <li>An example of your own writing.</li>
            <li>School reports, if you have them.</li>
            <li>A list of what is hard for you, at home, at school or at work.</li>
          </ul>
        </section>
        <section className={styles.section}>
          <h2>What you can say</h2>
          <div className={styles.text}>
            <p>When you write or call, one sentence is enough to start:</p>
            <blockquote className={styles.quote}>
              <p>
                “Reading and spelling take me much longer than they take other people, and I would
                like to know if you can assess someone of my age.”
              </p>
            </blockquote>
          </div>
        </section>
      </div>
      <p className={styles.checked}>Links checked on {checkedOn}.</p>
    </Page>
  )
}

function Places({ entries }: { entries: readonly HelpEntry[] }) {
  return (
    <ul className={styles.places}>
      {entries.map(({ id, name, what, url, linkText }) => (
        <li key={id}>
          <h3>{name}</h3>
          <p>{what}</p>
          <a className={styles.link} href={url} rel="noreferrer">
            {linkText}
          </a>
        </li>
      ))}
    </ul>
  )
}
