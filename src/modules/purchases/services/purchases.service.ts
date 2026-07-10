import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { TPurchaseOrderFormValues, TPurchaseOrderLineItemValues } from '@/modules/purchases/schemas/purchase-order.schema'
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

/**
 * The backend's `PurchaseOrderDetail` only stores one final unit cost — it has no separate
 * discount%/IVA% per line. Discount and tax are folded into the unit cost sent to the API; the
 * order's stored `Subtotal` already reflects the final, all-in amount.
 */
function toBackendItem(item: TPurchaseOrderLineItemValues) {
  const effectiveUnitCost = item.unitPrice * (1 - item.discount / 100) * (1 + item.ivaRate / 100)
  return { productId: item.productId, quantity: item.quantity, unitCost: effectiveUnitCost, currency: 'COP' }
}

export const purchasesService = {
  async getSummary(): Promise<IPurchaseSummary> {
    const { data } = await http.get<IPurchaseSummary>('/purchase-orders/summary')
    return data
  },

  async getMonthlyChart(): Promise<IPurchaseChartPoint[]> {
    const { data } = await http.get<IPurchaseChartPoint[]>('/purchase-orders/monthly-chart')
    return data
  },

  async listOrders(params: TListOrdersParams): Promise<IPaginatedResponse<IPurchaseOrderListItem>> {
    const { data } = await http.get<IPaginatedResponse<IPurchaseOrderListItem>>('/purchase-orders', { params })
    return data
  },

  async getOrderById(id: string): Promise<IPurchaseOrder> {
    const { data } = await http.get<IPurchaseOrder>(`/purchase-orders/${id}`)
    return data
  },

  async createOrder(values: TPurchaseOrderFormValues): Promise<IPurchaseOrder> {
    const { data } = await http.post<IPurchaseOrder>('/purchase-orders', {
      supplierId: values.supplierId,
      orderDate: values.date,
      expectedDate: values.estimatedDeliveryDate,
      notes: values.notes,
      items: values.items.map(toBackendItem),
    })
    return data
  },

  async updateOrder(id: string, values: TPurchaseOrderFormValues): Promise<IPurchaseOrder> {
    const { data } = await http.put<IPurchaseOrder>(`/purchase-orders/${id}`, {
      orderDate: values.date,
      expectedDate: values.estimatedDeliveryDate,
      notes: values.notes,
      items: values.items.map(toBackendItem),
    })
    return data
  },

  async approveOrder(id: string): Promise<void> {
    await http.post(`/purchase-orders/${id}/approve`)
  },

  async getOrderHistory(id: string): Promise<IPurchaseOrderHistoryEvent[]> {
    const { data } = await http.get<IPurchaseOrderHistoryEvent[]>(`/purchase-orders/${id}/history`)
    return data
  },

  async cancelOrder(id: string): Promise<void> {
    await http.post(`/purchase-orders/${id}/cancel`)
  },

  async listReceptions(params: TListReceptionsParams): Promise<IPaginatedResponse<IReceptionListItem>> {
    const { data } = await http.get<IPaginatedResponse<IReceptionListItem>>('/purchase-receipts', { params })
    return data
  },

  async createReception(values: TReceptionFormValues): Promise<void> {
    await http.post('/purchase-receipts', {
      orderId: values.orderId,
      lines: values.lines.map((line) => ({
        productId: line.productId,
        receivedQty: line.receivedQty,
        lotCode: line.lotCode,
        expirationDate: line.expirationDate,
      })),
    })
  },

  async listReturns(params: TListReturnsParams): Promise<IPaginatedResponse<IReturn>> {
    const { data } = await http.get<IPaginatedResponse<IReturn>>('/purchase-returns', { params })
    return data
  },

  async createReturn(values: TReturnFormValues): Promise<IReturn> {
    const { data } = await http.post<IReturn>('/purchase-returns', values)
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
      '/purchase-orders/approved-options',
    )
    return data
  },
}
