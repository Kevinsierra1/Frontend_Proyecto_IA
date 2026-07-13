import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { TSaleReturnFormValues } from '@/modules/sales/schemas/sale-return.schema'
import type {
  ICheckoutPayload,
  IConfirmSaleResult,
  ICustomerOption,
  IPOSProduct,
  IRegisterPaymentPayload,
  ISale,
  ISaleFilters,
  ISaleHistoryEvent,
  ISaleListItem,
  ISaleReceipt,
  ISalesHourlyPoint,
  ISalesSummary,
  ISuspendedSale,
} from '@/modules/sales/types/sale.types'

export interface IListParams {
  page: number
  pageSize: number
}

export type TListSalesParams = IListParams & ISaleFilters

export const salesService = {
  // POS
  async searchPOSProducts(search: string): Promise<IPOSProduct[]> {
    const { data } = await http.get<IPOSProduct[]>('/pos/products', { params: { search } })
    return data
  },

  async searchCustomers(search: string): Promise<ICustomerOption[]> {
    const { data } = await http.get<ICustomerOption[]>('/customers/options', { params: { search } })
    return data
  },

  async checkout(payload: ICheckoutPayload): Promise<ISaleReceipt> {
    const { data } = await http.post<ISaleReceipt>('/pos/checkout', payload)
    return data
  },

  async suspendSale(payload: ICheckoutPayload): Promise<void> {
    await http.post('/pos/suspend', payload)
  },

  async listSuspendedSales(): Promise<ISuspendedSale[]> {
    const { data } = await http.get<ISuspendedSale[]>('/pos/suspended')
    return data
  },

  async deleteSuspendedSale(id: string): Promise<void> {
    await http.delete(`/pos/suspended/${id}`)
  },

  // Admin
  async getSummary(): Promise<ISalesSummary> {
    const { data } = await http.get<ISalesSummary>('/sales/summary')
    return data
  },

  async getHourlyChart(): Promise<ISalesHourlyPoint[]> {
    const { data } = await http.get<ISalesHourlyPoint[]>('/sales/hourly-chart')
    return data
  },

  async listSales(params: TListSalesParams): Promise<IPaginatedResponse<ISaleListItem>> {
    const { data } = await http.get<IPaginatedResponse<ISaleListItem>>('/sales', { params })
    return data
  },

  async getSaleById(id: string): Promise<ISale> {
    const { data } = await http.get<ISale>(`/sales/${id}`)
    return data
  },

  async getSaleHistory(id: string): Promise<ISaleHistoryEvent[]> {
    const { data } = await http.get<ISaleHistoryEvent[]>(`/sales/${id}/history`)
    return data
  },

  async voidSale(id: string): Promise<void> {
    await http.post(`/sales/${id}/void`)
  },

  async createReturn(values: TSaleReturnFormValues): Promise<void> {
    await http.post('/sales/returns', values)
  },

  async confirmSale(id: string): Promise<IConfirmSaleResult> {
    const { data } = await http.post<IConfirmSaleResult>(`/sales/${id}/confirm`)
    return data
  },

  async registerPayment(payload: IRegisterPaymentPayload): Promise<void> {
    await http.post('/payments', payload)
  },
}
