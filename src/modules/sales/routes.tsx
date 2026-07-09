import type { RouteObject } from 'react-router'

export const salesRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { SalesListPage } = await import('./pages/SalesListPage')
      return { Component: SalesListPage }
    },
  },
  {
    path: 'quotes',
    lazy: async () => {
      const { QuotesListPage } = await import('./pages/QuotesListPage')
      return { Component: QuotesListPage }
    },
  },
  {
    path: 'quotes/new',
    lazy: async () => {
      const { QuoteFormPage } = await import('./pages/QuoteFormPage')
      return { Component: QuoteFormPage }
    },
  },
  {
    path: 'quotes/:id',
    lazy: async () => {
      const { QuoteDetailPage } = await import('./pages/QuoteDetailPage')
      return { Component: QuoteDetailPage }
    },
  },
  {
    path: ':id',
    lazy: async () => {
      const { SaleDetailPage } = await import('./pages/SaleDetailPage')
      return { Component: SaleDetailPage }
    },
  },
]

export const posRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { POSPage } = await import('./pages/POSPage')
      return { Component: POSPage }
    },
  },
]
