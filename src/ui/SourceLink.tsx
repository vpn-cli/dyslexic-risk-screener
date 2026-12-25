import { sources, type SourceId } from '../content/sources'

/** A source as "Zorzi et al., 2012", linked to the paper. */
export function SourceLink({ id }: { id: SourceId }) {
  const { authors, year, url } = sources[id]
  return (
    <a href={url} rel="noreferrer">
      {authors}, {year}
    </a>
  )
}
