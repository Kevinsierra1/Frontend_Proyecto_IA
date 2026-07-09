import type { RouteObject } from 'react-router'

export const errorRoutes: RouteObject[] = [
  {
    path: '401',
    lazy: async () => {
      const { UnauthorizedPage } = await import('./pages/UnauthorizedPage')
      return { Component: UnauthorizedPage }
    },
  },
  {
    path: '403',
    lazy: async () => {
      const { ForbiddenPage } = await import('./pages/ForbiddenPage')
      return { Component: ForbiddenPage }
    },
  },
  {
    path: '500',
    lazy: async () => {
      const { ServerErrorPage } = await import('./pages/ServerErrorPage')
      return { Component: ServerErrorPage }
    },
  },
  {
    path: '*',
    lazy: async () => {
      const { NotFoundPage } = await import('./pages/NotFoundPage')
      return { Component: NotFoundPage }
    },
  },
]
