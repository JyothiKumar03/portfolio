import { useSyncExternalStore } from "react"

const subscribe = (listener: () => void) => {
  window.addEventListener("scroll", listener, { passive: true })
  return () => window.removeEventListener("scroll", listener)
}

export const useScrolled = () => useSyncExternalStore(subscribe, () => window.scrollY > 24, () => false)
