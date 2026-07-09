import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

const MAX_RECENT_MODULES = 5

interface SidebarState {
  collapsed: boolean
  mobileOpen: boolean
  favorites: string[]
  recentModules: string[]
  toggleCollapsed: () => void
  setCollapsed: (collapsed: boolean) => void
  setMobileOpen: (open: boolean) => void
  toggleFavorite: (moduleId: string) => void
  pushRecentModule: (moduleId: string) => void
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set, get) => ({
      collapsed: false,
      mobileOpen: false,
      favorites: [],
      recentModules: [],
      toggleCollapsed: () => set({ collapsed: !get().collapsed }),
      setCollapsed: (collapsed) => set({ collapsed }),
      setMobileOpen: (open) => set({ mobileOpen: open }),
      toggleFavorite: (moduleId) => {
        const { favorites } = get()
        set({
          favorites: favorites.includes(moduleId)
            ? favorites.filter((id) => id !== moduleId)
            : [...favorites, moduleId],
        })
      },
      pushRecentModule: (moduleId) => {
        const { recentModules } = get()
        set({
          recentModules: [moduleId, ...recentModules.filter((id) => id !== moduleId)].slice(
            0,
            MAX_RECENT_MODULES,
          ),
        })
      },
    }),
    {
      name: 'smartliquor-sidebar',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        collapsed: state.collapsed,
        favorites: state.favorites,
        recentModules: state.recentModules,
      }),
    },
  ),
)
