export type ClipState = 'idle' | 'playing' | 'failed'
/** How one playing ended. `refused`: the browser wants a press before it plays any sound. */
export type ClipEnd = 'ended' | 'stopped' | 'refused' | 'failed'

/** A clip that has not started by now will not come in time to be useful. */
const startLimitMs = 8_000

const urlOf = (name: string) => `${import.meta.env.BASE_URL}audio/${name}.mp3`

/** Object URLs of the clips that are in memory, by name. */
const loaded = new Map<string, string>()
const asked = new Set<string>()

/** Loads clips into memory, so the check goes on when the connection drops. Safe to call twice. */
export function preloadClips(names: readonly string[]): void {
  for (const name of names) {
    if (asked.has(name)) continue
    asked.add(name)
    void load(name)
  }
}

async function load(name: string): Promise<void> {
  try {
    const response = await fetch(urlOf(name))
    // A static host may answer a missing file with the page itself.
    const isPage = response.headers.get('content-type')?.includes('text/html') ?? false
    if (!response.ok || isPage) throw new Error(`No clip ${name}`)
    loaded.set(name, URL.createObjectURL(await response.blob()))
  } catch {
    // playClip() then tries the address itself, and says so when that fails too.
    asked.delete(name)
  }
}

/** One player for all clips: phones allow later sounds only on a player that a press has started. */
let player: HTMLAudioElement | null = null
let finish: ((end: ClipEnd) => void) | null = null

let shown: { name: string; state: ClipState } = { name: '', state: 'idle' }
const listeners = new Set<() => void>()
const show = (name: string, state: ClipState) => {
  shown = { name, state }
  listeners.forEach((listener) => listener())
}

export const subscribeToClips = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
export const clipState = (name: string | undefined): ClipState =>
  shown.name === name ? shown.state : 'idle'

export function stopClip(): void {
  if (!finish) return
  player?.pause()
  finish('stopped')
}

/** Starts at once, without waiting for anything: the browser only allows sound right after a press. */
export function playClip(name: string): Promise<ClipEnd> {
  stopClip()
  const audio = (player ??= new Audio())

  return new Promise((resolve) => {
    const done = (end: ClipEnd) => {
      if (finish !== done) return
      finish = null
      clearTimeout(limit)
      show(name, end === 'failed' ? 'failed' : 'idle')
      resolve(end)
    }
    const limit = setTimeout(() => {
      audio.pause()
      done('failed')
    }, startLimitMs)

    finish = done
    audio.onended = () => done('ended')
    audio.onerror = () => done('failed')
    audio.src = loaded.get(name) ?? urlOf(name)
    audio.playbackRate = 1
    show(name, 'playing')
    audio.play().then(
      () => clearTimeout(limit),
      (error: unknown) => {
        const refused = error instanceof DOMException && error.name === 'NotAllowedError'
        done(refused ? 'refused' : 'failed')
      },
    )
  })
}
