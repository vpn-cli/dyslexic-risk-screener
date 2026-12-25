/** Runs when another tab changed or removed this entry of the storage. */
export function onOtherTab(key: string, listener: () => void): () => void {
  const listen = (event: StorageEvent) => {
    // The key is null when the whole storage was emptied.
    if (event.key === key || event.key === null) listener()
  }
  window.addEventListener('storage', listen)
  return () => window.removeEventListener('storage', listen)
}
