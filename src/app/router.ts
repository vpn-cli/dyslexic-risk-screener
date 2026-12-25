import { useSyncExternalStore } from 'react'

/** Pages live in the hash, so the app runs from any static host without server rules. */
export const pages = {
  home: '#/',
  check: '#/check',
  result: '#/result',
  settings: '#/settings',
  help: '#/help',
  about: '#/about',
} as const
export type PageId = keyof typeof pages

const subscribe = (listener: () => void) => {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

export function usePage(): PageId {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const found = Object.entries(pages).find(([, path]) => path === hash)
  return found ? (found[0] as PageId) : 'home'
}

export const goTo = (page: PageId) => {
  window.location.hash = pages[page]
}
