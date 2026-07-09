import { useEffect } from 'react'

import { resolveTheme, useThemeStore } from '@/shared/store/theme.store'

export function useTheme() {
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)

  useEffect(() => {
    const applyResolvedTheme = () => {
      const resolved = resolveTheme(theme)
      document.documentElement.classList.toggle('dark', resolved === 'dark')
    }

    applyResolvedTheme()

    if (theme !== 'system') {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', applyResolvedTheme)
    return () => mediaQuery.removeEventListener('change', applyResolvedTheme)
  }, [theme])

  return { theme, setTheme, resolvedTheme: resolveTheme(theme) }
}
