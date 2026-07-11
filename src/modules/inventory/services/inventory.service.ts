import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import { ADJUSTMENT_REASON_LABEL, type TAdjustmentFormValues } from '@/modules/inventory/schemas/adjustment.schema'
import {
  EAdjustmentType,
  type IAdjustment,
  type IInventorySummary,
  type ILocation,
  type ILocationOption,
  type ILot,
  type ILotOption,
  type IMovement,
  type IMovementFilters,
  type IMovementPoint,
  type IProductOption,
  type IStockFilters,
  type IStockItem,
} from '@/modules/inventory/types/inventory.types'

export interface IListParams {
  page: number
  pageSize: number
}

export type TListStockParams = IListParams & IStockFilters
export type TListMovementsParams = IListParams & IMovementFilters
export type TListLotsParams = IListParams & { search: string; expiringOnly: boolean }
export type TListAdjustmentsParams = IListParams & { search: string }
export type TListLocationsParams = IListParams & { search: string }

export const inventoryService = {
  async getSummary(): Promise<IInventorySummary> {
    const { data } = await http.get<IInventorySummary>('/inventory/summary')
    return data
  },

  async getMovementChart(): Promise<IMovementPoint[]> {
    const { data } = await http.get<IMovementPoint[]>('/inventory/movement-chart')
    return data
  },

  async listStock(params: TListStockParams): Promise<IPaginatedResponse<IStockItem>> {
    const { data } = await http.get<IPaginatedResponse<IStockItem>>('/inventory/stock', { params })
    return data
  },

  async listMovements(params: TListMovementsParams): Promise<IPaginatedResponse<IMovement>> {
    const { data } = await http.get<IPaginatedResponse<IMovement>>('/inventory/movements', { params })
    return data
  },

  async listKardex(params: TListMovementsParams): Promise<IPaginatedResponse<IMovement>> {
    const { data } = await http.get<IPaginatedResponse<IMovement>>('/inventory/kardex', { params })
    return data
  },

  async listLots(params: TListLotsParams): Promise<IPaginatedResponse<ILot>> {
    const { data } = await http.get<IPaginatedResponse<ILot>>('/inventory/lots', { params })
    return data
  },

  async listAdjustments(params: TListAdjustmentsParams): Promise<IPaginatedResponse<IAdjustment>> {
    const { data } = await http.get<IPaginatedResponse<IAdjustment>>('/inventory/adjustments', { params })
    return data
  },

  async createAdjustment(values: TAdjustmentFormValues): Promise<void> {
    // Real backend contract: two separate endpoints, no unified `/inventory/adjustments` POST, and
    // neither accepts a `notes`/`lotId` — increasing always creates a new lot (needs a unit cost),
    // decreasing always consumes FIFO automatically. `Reason`/`ReferenceDocument` are the only two
    // string slots the domain actually persists — the chosen reason's label goes in both, since
    // there's nowhere else for it to end up (see ADJUSTMENT_REASON_LABEL usage below).
    const reasonLabel = ADJUSTMENT_REASON_LABEL[values.reason] ?? values.reason

    if (values.type === EAdjustmentType.INCREASE) {
      await http.post('/inventory/adjustments/increase', {
        warehouseId: values.warehouseId,
        productId: values.productId,
        quantity: values.quantity,
        unitCost: values.unitCost,
        currency: 'COP',
        lotNumber: `AJU-${Date.now()}`,
        reason: reasonLabel,
        referenceDocument: reasonLabel,
      })
      return
    }

    await http.post('/inventory/adjustments/decrease', {
      warehouseId: values.warehouseId,
      productId: values.productId,
      quantity: values.quantity,
      reason: reasonLabel,
      referenceDocument: reasonLabel,
    })
  },

  async listLocations(params: TListLocationsParams): Promise<IPaginatedResponse<ILocation>> {
    const { data } = await http.get<IPaginatedResponse<ILocation>>('/warehouses', { params })
    return data
  },

  async searchProducts(search: string): Promise<IProductOption[]> {
    const { data } = await http.get<IProductOption[]>('/products/options', { params: { search } })
    return data
  },

  async getLotOptions(productId: string): Promise<ILotOption[]> {
    const { data } = await http.get<ILotOption[]>(`/products/${productId}/lots/options`)
    return data
  },

  async getLocationOptions(): Promise<ILocationOption[]> {
    const { data } = await http.get<ILocationOption[]>('/warehouses/options')
    return data
  },
}
