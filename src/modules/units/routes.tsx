import type { RouteObject } from 'react-router'

export const unitsRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { UnitsListPage } = await import('./pages/UnitsListPage')
      return { Component: UnitsListPage }
    },
  },
  {
    path: 'new',
    lazy: async () => {
      const { UnitFormPage } = await import('./pages/UnitFormPage')
      return { Component: UnitFormPage }
    },
  },
]
