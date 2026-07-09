import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type {
  ISupplier,
  ISupplierFilters,
  ISupplierHistoryEvent,
  ISupplierListItem,
  ISupplierOption,
  ISupplierPurchaseSummary,
  ISupplierStats,
  ISupplierSuppliedProduct,
} from '@/modules/suppliers/types/supplier.types'
import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'

export interface IListSuppliersParams extends ISupplierFilters {
  page: number
  pageSize: number
}

export const suppliersService = {
  async list(params: IListSuppliersParams): Promise<IPaginatedResponse<ISupplierListItem>> {
    const { data } = await http.get<IPaginatedResponse<ISupplierListItem>>('/suppliers', { params })
    return data
  },

  async getById(id: string): Promise<ISupplier> {
    const { data } = await http.get<ISupplier>(`/suppliers/${id}`)
    return data
  },

  async create(values: TSupplierFormValues): Promise<ISupplier> {
    const { data } = await http.post<ISupplier>('/suppliers', values)
    return data
  },

  async update(id: string, values: TSupplierFormValues): Promise<ISupplier> {
    const { data } = await http.put<ISupplier>(`/suppliers/${id}`, values)
    return data
  },

  async deactivate(id: string): Promise<void> {
    await http.post(`/suppliers/${id}/deactivate`)
  },

  async searchOptions(search: string): Promise<ISupplierOption[]> {
    const { data } = await http.get<ISupplierOption[]>('/suppliers/options', { params: { search } })
    return data
  },

  async getStats(id: string): Promise<ISupplierStats> {
    const { data } = await http.get<ISupplierStats>(`/suppliers/${id}/stats`)
    return data
  },

  async getPurchases(id: string): Promise<ISupplierPurchaseSummary[]> {
    const { data } = await http.get<ISupplierPurchaseSummary[]>(`/suppliers/${id}/purchases`)
    return data
  },

  async getSuppliedProducts(id: string): Promise<ISupplierSuppliedProduct[]> {
    const { data } = await http.get<ISupplierSuppliedProduct[]>(`/suppliers/${id}/products`)
    return data
  },

  async getHistory(id: string): Promise<ISupplierHistoryEvent[]> {
    const { data } = await http.get<ISupplierHistoryEvent[]>(`/suppliers/${id}/history`)
    return data
  },
}
