import type { RouteObject } from 'react-router'

export const reportsRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { ReportsPage } = await import('./pages/ReportsPage')
      return { Component: ReportsPage }
    },
  },
]
