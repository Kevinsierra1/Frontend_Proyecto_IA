import type { RouteObject } from 'react-router'

export const purchasesRoutes: RouteObject[] = [
  {
    path: 'orders',
    lazy: async () => {
      const { OrdersListPage } = await import('./pages/OrdersListPage')
      return { Component: OrdersListPage }
    },
  },
  {
    path: 'orders/new',
    lazy: async () => {
      const { OrderFormPage } = await import('./pages/OrderFormPage')
      return { Component: OrderFormPage }
    },
  },
  {
    path: 'orders/:id',
    lazy: async () => {
      const { OrderDetailPage } = await import('./pages/OrderDetailPage')
      return { Component: OrderDetailPage }
    },
  },
  {
    path: 'orders/:id/edit',
    lazy: async () => {
      const { OrderFormPage } = await import('./pages/OrderFormPage')
      return { Component: OrderFormPage }
    },
  },
  {
    path: 'receptions',
    lazy: async () => {
      const { ReceptionsPage } = await import('./pages/ReceptionsPage')
      return { Component: ReceptionsPage }
    },
  },
  {
    path: 'returns',
    lazy: async () => {
      const { ReturnsPage } = await import('./pages/ReturnsPage')
      return { Component: ReturnsPage }
    },
  },
]
