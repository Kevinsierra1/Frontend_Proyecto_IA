import type { RouteObject } from 'react-router'

export const brandsRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { BrandsListPage } = await import('./pages/BrandsListPage')
      return { Component: BrandsListPage }
    },
  },
  {
    path: 'new',
    lazy: async () => {
      const { BrandFormPage } = await import('./pages/BrandFormPage')
      return { Component: BrandFormPage }
    },
  },
]
