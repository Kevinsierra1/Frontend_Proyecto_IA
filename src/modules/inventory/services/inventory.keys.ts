import type {
  TListAdjustmentsParams,
  TListLocationsParams,
  TListLotsParams,
  TListMovementsParams,
  TListStockParams,
} from './inventory.service'

export const inventoryKeys = {
  summary: ['inventory', 'summary'] as const,
  movementChart: ['inventory', 'movement-chart'] as const,
  stock: (params: TListStockParams) => ['inventory', 'stock', params] as const,
  movements: (params: TListMovementsParams) => ['inventory', 'movements', params] as const,
  kardex: (params: TListMovementsParams) => ['inventory', 'kardex', params] as const,
  lots: (params: TListLotsParams) => ['inventory', 'lots', params] as const,
  adjustments: (params: TListAdjustmentsParams) => ['inventory', 'adjustments', params] as const,
  locations: (params: TListLocationsParams) => ['inventory', 'locations', params] as const,
  productOptions: (search: string) => ['inventory', 'product-options', search] as const,
  lotOptions: (productId: string) => ['inventory', 'lot-options', productId] as const,
  locationOptions: ['inventory', 'location-options'] as const,
}
