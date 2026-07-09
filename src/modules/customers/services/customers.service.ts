import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type {
  ICustomer,
  ICustomerFavoriteProduct,
  ICustomerFilters,
  ICustomerHistoryEvent,
  ICustomerInvoiceSummary,
  ICustomerListItem,
  ICustomerOption,
  ICustomerRecentPurchase,
  ICustomerReturnSummary,
} from '@/modules/customers/types/customer.types'
import type { TCustomerFormValues } from '@/modules/customers/schemas/customer.schema'

export interface IListCustomersParams extends ICustomerFilters {
  page: number
  pageSize: number
}

export const customersService = {
  async list(params: IListCustomersParams): Promise<IPaginatedResponse<ICustomerListItem>> {
    const { data } = await http.get<IPaginatedResponse<ICustomerListItem>>('/customers', { params })
    return data
  },

  async getById(id: string): Promise<ICustomer> {
    const { data } = await http.get<ICustomer>(`/customers/${id}`)
    return data
  },

  async create(values: TCustomerFormValues): Promise<ICustomer> {
    const { data } = await http.post<ICustomer>('/customers', values)
    return data
  },

  async update(id: string, values: TCustomerFormValues): Promise<ICustomer> {
    const { data } = await http.put<ICustomer>(`/customers/${id}`, values)
    return data
  },

  async deactivate(id: string): Promise<void> {
    await http.post(`/customers/${id}/deactivate`)
  },

  async searchOptions(search: string): Promise<ICustomerOption[]> {
    const { data } = await http.get<ICustomerOption[]>('/customers/options', { params: { search } })
    return data
  },

  async getRecentPurchases(id: string): Promise<ICustomerRecentPurchase[]> {
    const { data } = await http.get<ICustomerRecentPurchase[]>(`/customers/${id}/purchases`)
    return data
  },

  async getFavoriteProducts(id: string): Promise<ICustomerFavoriteProduct[]> {
    const { data } = await http.get<ICustomerFavoriteProduct[]>(`/customers/${id}/favorite-products`)
    return data
  },

  async getInvoices(id: string): Promise<ICustomerInvoiceSummary[]> {
    const { data } = await http.get<ICustomerInvoiceSummary[]>(`/customers/${id}/invoices`)
    return data
  },

  async getReturns(id: string): Promise<ICustomerReturnSummary[]> {
    const { data } = await http.get<ICustomerReturnSummary[]>(`/customers/${id}/returns`)
    return data
  },

  async getHistory(id: string): Promise<ICustomerHistoryEvent[]> {
    const { data } = await http.get<ICustomerHistoryEvent[]>(`/customers/${id}/history`)
    return data
  },
}
