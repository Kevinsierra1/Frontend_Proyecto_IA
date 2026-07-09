import { http } from '@/services/http'
import type { ICatalogOption } from '@/modules/products/types/product.types'

/**
 * Read-only reference lists consumed by the Products form and filters.
 * Categorías, Marcas, Presentaciones and Unidades will eventually own
 * their own CRUD modules — until then, Products only needs `{id, name}`
 * option lists from these endpoints.
 */
export const catalogService = {
  async getCategories(): Promise<ICatalogOption[]> {
    const { data } = await http.get<ICatalogOption[]>('/categories', { params: { status: 'active' } })
    return data
  },

  async getBrands(): Promise<ICatalogOption[]> {
    const { data } = await http.get<ICatalogOption[]>('/brands', { params: { status: 'active' } })
    return data
  },

  async getPresentations(): Promise<ICatalogOption[]> {
    const { data } = await http.get<ICatalogOption[]>('/presentations')
    return data
  },

  async getUnits(): Promise<ICatalogOption[]> {
    const { data } = await http.get<ICatalogOption[]>('/units')
    return data
  },
}
