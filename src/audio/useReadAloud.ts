import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

/** Some browsers never fill the list of voices. After this time there is no point in waiting. */
const patienceMs = 2_000

// Android writes en_IN where other systems write en-IN.
const languageOf = (voice: SpeechSynthesisVoice) => voice.lang.replace('_', '-').toLowerCase()

/** Only voices that run on the device: an online voice would send the text away. */
function pickVoice(): SpeechSynthesisVoice | undefined {
  const local = speechSynthesis
    .getVoices()
    .filter((voice) => voice.localService && /^en\b/.test(languageOf(voice)))
  return (
    local.find((voice) => languageOf(voice) === 'en-in') ??
    local.find((voice) => languageOf(voice) === 'en-gb') ??
    local[0]
  )
}

type VoiceState = 'waiting' | 'none' | 'ready'

function voiceState(): VoiceState {
  if (!supported) return 'none'
  if (pickVoice()) return 'ready'
  return speechSynthesis.getVoices().length === 0 ? 'waiting' : 'none'
}

function subscribeToVoices(listener: () => void) {
  if (!supported) return () => undefined
  // Older Safari has the voices at once, but cannot be listened to.
  speechSynthesis.addEventListener?.('voiceschanged', listener)
  return () => speechSynthesis.removeEventListener?.('voiceschanged', listener)
}

const sentencesOf = (text: string) =>
  (text.match(/[^.!?]+[.!?]*[”’"')]*/g) ?? []).map((part) => part.trim()).filter(Boolean)

/** The browser has one voice for the whole page, so there is one reading at a time. */
let stopCurrent: (() => void) | null = null

/** Reads sentence by sentence, because Chrome goes silent in the middle of a long text. */
function speak(text: string, onStop: () => void): () => void {
  stopCurrent?.()
  const voice = pickVoice()
  const waiting = sentencesOf(text)
  let utterance: SpeechSynthesisUtterance | null = null
  let stopped = false

  const stop = () => {
    if (stopped) return
    stopped = true
    stopCurrent = null
    if (utterance) utterance.onend = utterance.onerror = null
    speechSynthesis.cancel()
    onStop()
  }
  const next = () => {
    const sentence = waiting.shift()
    if (stopped) return
    if (!voice || sentence === undefined) {
      stop()
      return
    }
    utterance = new SpeechSynthesisUtterance(sentence)
    utterance.voice = voice
    utterance.lang = voice.lang
    utterance.onend = next
    utterance.onerror = stop
    speechSynthesis.speak(utterance)
  }

  stopCurrent = stop
  next()
  return stop
}

export function useReadAloud(text: string) {
  const voice = useSyncExternalStore(subscribeToVoices, voiceState)
  const [patient, setPatient] = useState(true)
  const [speaking, setSpeaking] = useState(false)
  const stopRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setPatient(false), patienceMs)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Without this some browsers go on speaking after a reload.
    const stop = () => stopRef.current?.()
    window.addEventListener('pagehide', stop)
    return () => {
      window.removeEventListener('pagehide', stop)
      stop()
    }
  }, [text])

  const start = useCallback(() => {
    // speak() first stops an earlier reading, so "speaking" is set after it.
    let over = false
    stopRef.current = speak(text, () => {
      over = true
      setSpeaking(false)
    })
    if (!over) setSpeaking(true)
  }, [text])
  const stop = useCallback(() => stopRef.current?.(), [])

  const state: VoiceState = voice === 'waiting' && !patient ? 'none' : voice
  return { state, speaking, start, stop }
}
