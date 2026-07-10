import type { RouteObject } from 'react-router'

import { CustomerAuthGuard } from '@/router/customerGuard'

export const storefrontRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { HomePage } = await import('./pages/HomePage')
      return { Component: HomePage }
    },
  },
  {
    path: 'productos/:id',
    lazy: async () => {
      const { ProductDetailPage } = await import('./pages/ProductDetailPage')
      return { Component: ProductDetailPage }
    },
  },
  {
    path: 'carrito',
    lazy: async () => {
      const { CartPage } = await import('./pages/CartPage')
      return { Component: CartPage }
    },
  },
  {
    path: 'login',
    lazy: async () => {
      const { CustomerLoginPage } = await import('./pages/CustomerLoginPage')
      return { Component: CustomerLoginPage }
    },
  },
  {
    path: 'registro',
    lazy: async () => {
      const { CustomerRegisterPage } = await import('./pages/CustomerRegisterPage')
      return { Component: CustomerRegisterPage }
    },
  },
  {
    element: <CustomerAuthGuard />,
    children: [
      {
        path: 'checkout',
        lazy: async () => {
          const { CheckoutPage } = await import('./pages/CheckoutPage')
          return { Component: CheckoutPage }
        },
      },
      {
        path: 'pedidos',
        lazy: async () => {
          const { OrderHistoryPage } = await import('./pages/OrderHistoryPage')
          return { Component: OrderHistoryPage }
        },
      },
      {
        path: 'pedidos/confirmacion',
        lazy: async () => {
          const { OrderConfirmationPage } = await import('./pages/OrderConfirmationPage')
          return { Component: OrderConfirmationPage }
        },
      },
    ],
  },
]
