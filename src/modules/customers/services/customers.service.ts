import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import {
  ECustomerDocumentType,
  type ICustomer,
  type ICustomerFavoriteProduct,
  type ICustomerFilters,
  type ICustomerHistoryEvent,
  type ICustomerInvoiceSummary,
  type ICustomerListItem,
  type ICustomerOption,
  type ICustomerRecentPurchase,
  type ICustomerReturnSummary,
  type ICustomerSummary,
} from '@/modules/customers/types/customer.types'
import type { TCustomerFormValues } from '@/modules/customers/schemas/customer.schema'

export interface IListCustomersParams extends ICustomerFilters {
  page: number
  pageSize: number
}

/** Backend's `CustomerDocumentType` enum member names (`Enum.Parse` target) vs. the frontend's short codes. */
const DOCUMENT_TYPE_TO_BACKEND: Record<ECustomerDocumentType, string> = {
  [ECustomerDocumentType.CC]: 'CedulaCiudadania',
  [ECustomerDocumentType.CE]: 'CedulaExtranjeria',
  [ECustomerDocumentType.NIT]: 'Nit',
  [ECustomerDocumentType.PASSPORT]: 'Pasaporte',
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
    const { data: created } = await http.post<ICustomer>('/customers', {
      documentType: DOCUMENT_TYPE_TO_BACKEND[values.documentType],
      documentNumber: values.document,
      firstName: values.firstName,
      lastName: values.lastName,
      businessName: null,
      customerType: values.isFrequent ? 'Frequent' : 'Counter',
      email: values.email,
      phone: values.phone,
      creditLimit: values.creditLimit,
    })

    if (values.country && values.city && values.address) {
      await http.post(`/customers/${created.id}/addresses`, {
        country: values.country,
        department: values.department,
        city: values.city,
        addressLine: values.address,
        postalCode: null,
      })
      return this.getById(created.id)
    }

    return created
  },

  async update(id: string, values: TCustomerFormValues): Promise<ICustomer> {
    await http.put(`/customers/${id}`, {
      firstName: values.firstName,
      lastName: values.lastName,
      businessName: null,
      email: values.email,
      phone: values.phone,
    })
    return this.getById(id)
  },

  async deactivate(id: string): Promise<void> {
    await http.post(`/customers/${id}/block`)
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

  async getSummary(): Promise<ICustomerSummary> {
    const { data } = await http.get<ICustomerSummary>('/customers/summary')
    return data
  },
}
