import type { RouteObject } from 'react-router'

export const paymentsRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { PaymentMethodsPage } = await import('./pages/PaymentMethodsPage')
      return { Component: PaymentMethodsPage }
    },
  },
  {
    path: 'methods',
    lazy: async () => {
      const { PaymentMethodsPage } = await import('./pages/PaymentMethodsPage')
      return { Component: PaymentMethodsPage }
    },
  },
  {
    path: 'collections',
    lazy: async () => {
      const { CollectionsPage } = await import('./pages/CollectionsPage')
      return { Component: CollectionsPage }
    },
  },
]
