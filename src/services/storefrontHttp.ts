import axios, { AxiosHeaders, type AxiosError } from 'axios'

import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'
import { ApiError, DEFAULT_ERROR_MESSAGE, NETWORK_ERROR_MESSAGE } from '@/utils/api-error'
import type { IApiErrorBody } from '@/types/api.types'

/**
 * Second Axios instance for the public storefront, separate from `http.ts`. Attaches the customer's
 * token (`customerAuth.store`), never the staff one — a staff member browsing `/tienda` while still
 * logged into the admin keeps both sessions independent.
 *
 * No token-refresh interceptor: the backend only exposes `/storefront/auth/register` and `/login`
 * today, no `/storefront/auth/refresh` endpoint yet (same deferral as staff's forgot-password). A 401
 * here just clears the customer session so the guard redirects to login.
 */
export const storefrontHttp = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 20_000,
})

storefrontHttp.interceptors.request.use((config) => {
  const { accessToken } = useCustomerAuthStore.getState()

  config.headers = config.headers ?? new AxiosHeaders()
  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`)
  }
  config.headers.set('X-Correlation-Id', crypto.randomUUID())

  return config
})

storefrontHttp.interceptors.response.use(
  (response) => response,
  (error: AxiosError<IApiErrorBody>) => {
    if (!error.response) {
      return Promise.reject(new ApiError(0, { message: NETWORK_ERROR_MESSAGE }))
    }

    const { status } = error.response

    if (status === 401) {
      useCustomerAuthStore.getState().clearSession()
    }

    const body = error.response.data
    const message = body?.message ?? DEFAULT_ERROR_MESSAGE
    return Promise.reject(new ApiError(status, { ...body, message }))
  },
)
