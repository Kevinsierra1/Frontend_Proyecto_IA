import { createBrowserRouter } from 'react-router'

import { administrationRoutes } from '@/modules/administration'
import { authRoutes } from '@/modules/auth'
import { billingRoutes } from '@/modules/billing'
import { brandsRoutes } from '@/modules/brands'
import { categoriesRoutes } from '@/modules/categories'
import { customersRoutes } from '@/modules/customers'
import { dashboardRoutes } from '@/modules/dashboard'
import { errorRoutes } from '@/modules/errors'
import { inventoryRoutes } from '@/modules/inventory'
import { paymentsRoutes } from '@/modules/payments'
import { productsRoutes } from '@/modules/products'
import { purchasesRoutes } from '@/modules/purchases'
import { reportsRoutes } from '@/modules/reports'
import { posRoutes, salesRoutes } from '@/modules/sales'
import { storefrontRoutes } from '@/modules/storefront'
import { suppliersRoutes } from '@/modules/suppliers'
import { taxesRoutes } from '@/modules/taxes'
import { unitsRoutes } from '@/modules/units'
import { RootErrorBoundary } from './RootErrorBoundary'
import { AuthGuard } from './protected'
import { GuestGuard } from './guest'

export const router = createBrowserRouter([
  {
    errorElement: <RootErrorBoundary />,
    children: [
      {
        element: <AuthGuard />,
        children: [
          {
            lazy: async () => {
              const { DashboardLayout } = await import('@/layouts/DashboardLayout')
              return { Component: DashboardLayout }
            },
            children: [
              ...dashboardRoutes,
              {
                path: 'catalog/products',
                children: productsRoutes,
              },
              {
                path: 'catalog/categories',
                children: categoriesRoutes,
              },
              {
                path: 'catalog/brands',
                children: brandsRoutes,
              },
              {
                path: 'catalog/units',
                children: unitsRoutes,
              },
              {
                path: 'catalog/taxes',
                children: taxesRoutes,
              },
              {
                path: 'inventory',
                children: inventoryRoutes,
              },
              {
                path: 'purchases',
                children: purchasesRoutes,
              },
              {
                path: 'sales',
                children: salesRoutes,
              },
              {
                path: 'customers',
                children: customersRoutes,
              },
              {
                path: 'suppliers',
                children: suppliersRoutes,
              },
              {
                path: 'billing',
                children: billingRoutes,
              },
              {
                path: 'payments',
                children: paymentsRoutes,
              },
              {
                path: 'reports',
                children: reportsRoutes,
              },
              {
                path: 'admin',
                children: administrationRoutes,
              },
            ],
          },
          {
            path: 'sales/pos',
            lazy: async () => {
              const { POSLayout } = await import('@/layouts/POSLayout')
              return { Component: POSLayout }
            },
            children: posRoutes,
          },
        ],
      },
      {
        element: <GuestGuard />,
        children: [
          {
            lazy: async () => {
              const { AuthLayout } = await import('@/layouts/AuthLayout')
              return { Component: AuthLayout }
            },
            children: authRoutes,
          },
        ],
      },
      {
        path: 'tienda',
        lazy: async () => {
          const { StorefrontLayout } = await import('@/layouts/StorefrontLayout')
          return { Component: StorefrontLayout }
        },
        children: storefrontRoutes,
      },
      {
        lazy: async () => {
          const { ErrorLayout } = await import('@/layouts/ErrorLayout')
          return { Component: ErrorLayout }
        },
        children: errorRoutes,
      },
    ],
  },
])
