'use client'

import { useCallback, useSyncExternalStore } from 'react'

const EVENT = 'localadforge-storage'

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(EVENT, callback)
  }
}

export function useLocalStorage(key: string, fallback = '') {
  const value = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key) ?? fallback,
    () => fallback,
  )

  const setValue = useCallback(
    (next: string) => {
      if (next) window.localStorage.setItem(key, next)
      else window.localStorage.removeItem(key)
      window.dispatchEvent(new Event(EVENT))
    },
    [key],
  )

  return [value, setValue] as const
}
