import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { TPurchaseOrderFormValues } from '@/modules/purchases/schemas/purchase-order.schema'
import type { TReceptionFormValues } from '@/modules/purchases/schemas/reception.schema'
import type { TReturnFormValues } from '@/modules/purchases/schemas/return.schema'
import type {
  IPurchaseChartPoint,
  IPurchaseOrder,
  IPurchaseOrderFilters,
  IPurchaseOrderHistoryEvent,
  IPurchaseOrderListItem,
  IPurchaseProductOption,
  IPurchaseSummary,
  IReceptionListItem,
  IReturn,
  ISupplierOption,
} from '@/modules/purchases/types/purchase.types'

export interface IListParams {
  page: number
  pageSize: number
}

export type TListOrdersParams = IListParams & IPurchaseOrderFilters
export type TListReceptionsParams = IListParams & { search: string }
export type TListReturnsParams = IListParams & { search: string }

export const purchasesService = {
  async getSummary(): Promise<IPurchaseSummary> {
    const { data } = await http.get<IPurchaseSummary>('/purchases/summary')
    return data
  },

  async getMonthlyChart(): Promise<IPurchaseChartPoint[]> {
    const { data } = await http.get<IPurchaseChartPoint[]>('/purchases/monthly-chart')
    return data
  },

  async listOrders(params: TListOrdersParams): Promise<IPaginatedResponse<IPurchaseOrderListItem>> {
    const { data } = await http.get<IPaginatedResponse<IPurchaseOrderListItem>>('/purchases/orders', {
      params,
    })
    return data
  },

  async getOrderById(id: string): Promise<IPurchaseOrder> {
    const { data } = await http.get<IPurchaseOrder>(`/purchases/orders/${id}`)
    return data
  },

  async createOrder(values: TPurchaseOrderFormValues): Promise<IPurchaseOrder> {
    const { data } = await http.post<IPurchaseOrder>('/purchases/orders', values)
    return data
  },

  async updateOrder(id: string, values: TPurchaseOrderFormValues): Promise<IPurchaseOrder> {
    const { data } = await http.put<IPurchaseOrder>(`/purchases/orders/${id}`, values)
    return data
  },

  async approveOrder(id: string): Promise<void> {
    await http.post(`/purchases/orders/${id}/approve`)
  },

  async getOrderHistory(id: string): Promise<IPurchaseOrderHistoryEvent[]> {
    const { data } = await http.get<IPurchaseOrderHistoryEvent[]>(`/purchases/orders/${id}/history`)
    return data
  },

  async cancelOrder(id: string): Promise<void> {
    await http.post(`/purchases/orders/${id}/cancel`)
  },

  async listReceptions(params: TListReceptionsParams): Promise<IPaginatedResponse<IReceptionListItem>> {
    const { data } = await http.get<IPaginatedResponse<IReceptionListItem>>('/purchases/receptions', {
      params,
    })
    return data
  },

  async createReception(values: TReceptionFormValues): Promise<void> {
    await http.post('/purchases/receptions', values)
  },

  async listReturns(params: TListReturnsParams): Promise<IPaginatedResponse<IReturn>> {
    const { data } = await http.get<IPaginatedResponse<IReturn>>('/purchases/returns', { params })
    return data
  },

  async createReturn(values: TReturnFormValues): Promise<IReturn> {
    const { data } = await http.post<IReturn>('/purchases/returns', values)
    return data
  },

  async searchSuppliers(search: string): Promise<ISupplierOption[]> {
    const { data } = await http.get<ISupplierOption[]>('/suppliers/options', { params: { search } })
    return data
  },

  async searchProducts(search: string): Promise<IPurchaseProductOption[]> {
    const { data } = await http.get<IPurchaseProductOption[]>('/products/options', { params: { search } })
    return data
  },

  async getApprovedOrderOptions(): Promise<Pick<IPurchaseOrderListItem, 'id' | 'number' | 'supplierName'>[]> {
    const { data } = await http.get<Pick<IPurchaseOrderListItem, 'id' | 'number' | 'supplierName'>[]>(
      '/purchases/orders/approved-options',
    )
    return data
  },
}
