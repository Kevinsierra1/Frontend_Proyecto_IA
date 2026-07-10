import type { RouteObject } from 'react-router'

export const categoriesRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { CategoriesListPage } = await import('./pages/CategoriesListPage')
      return { Component: CategoriesListPage }
    },
  },
  {
    path: 'new',
    lazy: async () => {
      const { CategoryFormPage } = await import('./pages/CategoryFormPage')
      return { Component: CategoryFormPage }
    },
  },
]
