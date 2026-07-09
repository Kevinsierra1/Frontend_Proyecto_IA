import type { RouteObject } from 'react-router'

export const productsRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { ProductsListPage } = await import('./pages/ProductsListPage')
      return { Component: ProductsListPage }
    },
  },
  {
    path: 'new',
    lazy: async () => {
      const { ProductFormPage } = await import('./pages/ProductFormPage')
      return { Component: ProductFormPage }
    },
  },
  {
    path: ':id',
    lazy: async () => {
      const { ProductDetailPage } = await import('./pages/ProductDetailPage')
      return { Component: ProductDetailPage }
    },
  },
  {
    path: ':id/edit',
    lazy: async () => {
      const { ProductFormPage } = await import('./pages/ProductFormPage')
      return { Component: ProductFormPage }
    },
  },
]
