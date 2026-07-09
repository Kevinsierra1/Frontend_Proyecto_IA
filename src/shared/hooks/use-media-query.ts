import { useSyncExternalStore } from 'react'

function subscribe(query: string) {
  return (callback: () => void) => {
    const mediaQueryList = window.matchMedia(query)
    mediaQueryList.addEventListener('change', callback)
    return () => mediaQueryList.removeEventListener('change', callback)
  }
}

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    subscribe(query),
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const BREAKPOINTS = {
  mobile: '(min-width: 375px)',
  tablet: '(min-width: 768px)',
  laptop: '(min-width: 1280px)',
  desktop: '(min-width: 1440px)',
} as const
