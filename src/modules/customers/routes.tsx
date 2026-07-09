import type { RouteObject } from 'react-router'

export const customersRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { CustomersListPage } = await import('./pages/CustomersListPage')
      return { Component: CustomersListPage }
    },
  },
  {
    path: 'new',
    lazy: async () => {
      const { CustomerFormPage } = await import('./pages/CustomerFormPage')
      return { Component: CustomerFormPage }
    },
  },
  {
    path: ':id',
    lazy: async () => {
      const { CustomerDetailPage } = await import('./pages/CustomerDetailPage')
      return { Component: CustomerDetailPage }
    },
  },
  {
    path: ':id/edit',
    lazy: async () => {
      const { CustomerFormPage } = await import('./pages/CustomerFormPage')
      return { Component: CustomerFormPage }
    },
  },
]
