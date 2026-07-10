import type { RouteObject } from 'react-router'

export const taxesRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { TaxesListPage } = await import('./pages/TaxesListPage')
      return { Component: TaxesListPage }
    },
  },
  {
    path: 'new',
    lazy: async () => {
      const { TaxFormPage } = await import('./pages/TaxFormPage')
      return { Component: TaxFormPage }
    },
  },
  {
    path: ':id/edit',
    lazy: async () => {
      const { TaxFormPage } = await import('./pages/TaxFormPage')
      return { Component: TaxFormPage }
    },
  },
]
