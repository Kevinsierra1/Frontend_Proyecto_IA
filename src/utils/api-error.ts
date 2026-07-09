import type { IApiErrorBody } from '@/types/api.types'

export class ApiError extends Error {
  readonly status: number
  readonly code?: string
  readonly correlationId?: string
  readonly fieldErrors?: Record<string, string[]>

  constructor(status: number, body: IApiErrorBody) {
    super(body.message)
    this.name = 'ApiError'
    this.status = status
    this.code = body.code
    this.correlationId = body.correlationId
    this.fieldErrors = body.errors
  }
}

export const DEFAULT_ERROR_MESSAGE =
  'No fue posible completar la operación. Intenta nuevamente o contacta al administrador si el problema persiste.'

export const NETWORK_ERROR_MESSAGE =
  'No fue posible conectar con el servidor. Verifica tu conexión e intenta nuevamente.'
