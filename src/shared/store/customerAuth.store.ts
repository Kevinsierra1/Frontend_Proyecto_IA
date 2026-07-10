import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type {
  ICustomerAuthSession,
  ICustomerProfile,
} from '@/modules/storefront/types/storefront.types'

interface CustomerAuthState {
  customer: ICustomerProfile | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  setSession: (session: ICustomerAuthSession) => void
  clearSession: () => void
}

/**
 * Completely separate from `auth.store.ts` (staff) — different storage key, different shape, no
 * roles/permissions. Deliberately allowed to coexist: a staff member can stay logged into the admin
 * while also browsing/buying on the storefront with a customer session.
 */
export const useCustomerAuthStore = create<CustomerAuthState>()(
  persist(
    (set) => ({
      customer: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      setSession: (session) =>
        set({
          customer: {
            customerId: session.customerId,
            firstName: session.firstName,
            lastName: session.lastName,
            email: session.email,
          },
          accessToken: session.accessToken,
          refreshToken: session.refreshToken,
          isAuthenticated: true,
        }),
      clearSession: () =>
        set({
          customer: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'smartliquor-storefront-auth',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
