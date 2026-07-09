import type { RouteObject } from 'react-router'

export const authRoutes: RouteObject[] = [
  {
    path: 'login',
    lazy: async () => {
      const { LoginPage } = await import('./pages/LoginPage')
      return { Component: LoginPage }
    },
  },
  {
    path: 'forgot-password',
    lazy: async () => {
      const { ForgotPasswordPage } = await import('./pages/ForgotPasswordPage')
      return { Component: ForgotPasswordPage }
    },
  },
  {
    path: 'reset-password',
    lazy: async () => {
      const { ResetPasswordPage } = await import('./pages/ResetPasswordPage')
      return { Component: ResetPasswordPage }
    },
  },
]
