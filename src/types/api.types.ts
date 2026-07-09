export interface IApiErrorBody {
  message: string
  code?: string
  correlationId?: string
  errors?: Record<string, string[]>
}

export interface IPaginationMeta {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface IPaginatedResponse<T> {
  data: T[]
  meta: IPaginationMeta
}
