import type { RouteObject } from 'react-router'

export const inventoryRoutes: RouteObject[] = [
  {
    path: 'stock',
    lazy: async () => {
      const { StockPage } = await import('./pages/StockPage')
      return { Component: StockPage }
    },
  },
  {
    path: 'movements',
    lazy: async () => {
      const { MovementsPage } = await import('./pages/MovementsPage')
      return { Component: MovementsPage }
    },
  },
  {
    path: 'kardex',
    lazy: async () => {
      const { KardexPage } = await import('./pages/KardexPage')
      return { Component: KardexPage }
    },
  },
  {
    path: 'lots',
    lazy: async () => {
      const { LotsPage } = await import('./pages/LotsPage')
      return { Component: LotsPage }
    },
  },
  {
    path: 'adjustments',
    lazy: async () => {
      const { AdjustmentsPage } = await import('./pages/AdjustmentsPage')
      return { Component: AdjustmentsPage }
    },
  },
  {
    path: 'locations',
    lazy: async () => {
      const { LocationsPage } = await import('./pages/LocationsPage')
      return { Component: LocationsPage }
    },
  },
]
