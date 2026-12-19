import { useSyncExternalStore } from 'react'

const KEY = 'til:motion'
const query = window.matchMedia('(prefers-reduced-motion: reduce)')
const listeners = new Set()

const read = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

let enabled = read() ? read() === 'on' : !query.matches

const apply = () => {
  document.documentElement.dataset.motion = enabled ? 'on' : 'off'
}
apply()

export function setMotion(value) {
  enabled = value
  apply()
  try {
    localStorage.setItem(KEY, value ? 'on' : 'off')
  } catch {
    /* modo privado */
  }
  listeners.forEach((notify) => notify())
}

const subscribe = (notify) => {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export const useMotion = () => useSyncExternalStore(subscribe, () => enabled)
