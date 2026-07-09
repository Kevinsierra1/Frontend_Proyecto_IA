import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type TTheme = 'light' | 'dark' | 'system'

interface ThemeState {
  theme: TTheme
  setTheme: (theme: TTheme) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'smartliquor-theme',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

export function resolveTheme(theme: TTheme): 'light' | 'dark' {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return theme
}
