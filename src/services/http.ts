import axios, { AxiosHeaders, type AxiosError } from 'axios'

import { useAuthStore } from '@/shared/store/auth.store'
import { ApiError, DEFAULT_ERROR_MESSAGE, NETWORK_ERROR_MESSAGE } from '@/utils/api-error'
import type { IApiErrorBody } from '@/types/api.types'

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean
  }
}

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 20_000,
})

http.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState()

  config.headers = config.headers ?? new AxiosHeaders()
  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`)
  }
  config.headers.set('X-Correlation-Id', crypto.randomUUID())

  if (import.meta.env.DEV) {
    console.debug(`[http] → ${config.method?.toUpperCase()} ${config.url}`)
  }

  return config
})

let isRefreshing = false
let refreshQueue: Array<(token: string | null) => void> = []

function subscribeTokenRefresh(callback: (token: string | null) => void) {
  refreshQueue.push(callback)
}

function notifyRefreshSubscribers(token: string | null) {
  refreshQueue.forEach((callback) => callback(token))
  refreshQueue = []
}

async function refreshAccessToken(): Promise<string | null> {
  const { refreshToken, setTokens, clearSession } = useAuthStore.getState()

  if (!refreshToken) {
    clearSession()
    return null
  }

  try {
    const response = await axios.post<{ accessToken: string; refreshToken: string }>(
      `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
      { refreshToken },
    )
    setTokens(response.data)
    return response.data.accessToken
  } catch {
    clearSession()
    return null
  }
}

http.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.debug(`[http] ← ${response.status} ${response.config.url}`)
    }
    return response
  },
  async (error: AxiosError<IApiErrorBody>) => {
    const originalRequest = error.config

    if (!error.response) {
      return Promise.reject(new ApiError(0, { message: NETWORK_ERROR_MESSAGE }))
    }

    const { status } = error.response

    if (status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true

      if (!isRefreshing) {
        isRefreshing = true
        const newToken = await refreshAccessToken()
        isRefreshing = false
        notifyRefreshSubscribers(newToken)

        if (!newToken) {
          return Promise.reject(
            new ApiError(401, { message: 'Tu sesión ha expirado. Inicia sesión nuevamente.' }),
          )
        }
      }

      return new Promise((resolve, reject) => {
        subscribeTokenRefresh((token) => {
          if (!token) {
            reject(new ApiError(401, { message: 'Tu sesión ha expirado. Inicia sesión nuevamente.' }))
            return
          }
          originalRequest.headers = originalRequest.headers ?? new AxiosHeaders()
          originalRequest.headers.set('Authorization', `Bearer ${token}`)
          resolve(http(originalRequest))
        })
      })
    }

    const body = error.response.data
    const message = body?.message ?? DEFAULT_ERROR_MESSAGE
    return Promise.reject(new ApiError(status, { ...body, message }))
  },
)
