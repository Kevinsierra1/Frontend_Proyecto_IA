import type { RouteObject } from 'react-router'

export const suppliersRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { SuppliersListPage } = await import('./pages/SuppliersListPage')
      return { Component: SuppliersListPage }
    },
  },
  {
    path: 'new',
    lazy: async () => {
      const { SupplierFormPage } = await import('./pages/SupplierFormPage')
      return { Component: SupplierFormPage }
    },
  },
  {
    path: ':id',
    lazy: async () => {
      const { SupplierDetailPage } = await import('./pages/SupplierDetailPage')
      return { Component: SupplierDetailPage }
    },
  },
  {
    path: ':id/edit',
    lazy: async () => {
      const { SupplierFormPage } = await import('./pages/SupplierFormPage')
      return { Component: SupplierFormPage }
    },
  },
]
