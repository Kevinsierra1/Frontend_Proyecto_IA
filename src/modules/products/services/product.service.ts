import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type {
  IPresentation,
  IProduct,
  IProductFilters,
  IProductHistoryEvent,
  IProductImage,
  IProductImportResult,
  IProductListItem,
  IProductSummary,
} from '@/modules/products/types/product.types'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import type { TPresentationFormValues } from '@/modules/products/schemas/presentation.schema'
import type { TProductImageFormValues } from '@/modules/products/schemas/product-image.schema'

export interface IListProductsParams extends IProductFilters {
  page: number
  pageSize: number
  sortBy?: string
  sortDir?: 'asc' | 'desc'
}

export const productService = {
  async list(params: IListProductsParams): Promise<IPaginatedResponse<IProductListItem>> {
    const { data } = await http.get<IPaginatedResponse<IProductListItem>>('/products', { params })
    return data
  },

  async getById(id: string): Promise<IProduct> {
    const { data } = await http.get<IProduct>(`/products/${id}`)
    return data
  },

  async create(values: TProductFormValues): Promise<IProduct> {
    const { data } = await http.post<IProduct>('/products', {
      sku: values.sku,
      name: values.name,
      description: values.description,
      brandId: values.brandId,
      categoryId: values.categoryId,
      unitOfMeasureId: values.unitId,
      price: values.price,
      currency: 'COP',
      alcoholPercentage: values.alcoholPercentage,
      volumeMilliliters: values.volumeMilliliters,
    })
    return data
  },

  async update(id: string, values: TProductFormValues): Promise<IProduct> {
    const { data } = await http.put<IProduct>(`/products/${id}`, {
      name: values.name,
      description: values.description,
      brandId: values.brandId,
      categoryId: values.categoryId,
      unitOfMeasureId: values.unitId,
      price: values.price,
      currency: 'COP',
      alcoholPercentage: values.alcoholPercentage,
      volumeMilliliters: values.volumeMilliliters,
    })
    return data
  },

  async deactivate(id: string): Promise<void> {
    await http.post(`/products/${id}/deactivate`)
  },

  async duplicate(id: string): Promise<IProduct> {
    const { data } = await http.post<IProduct>(`/products/${id}/duplicate`)
    return data
  },

  async getSummary(id: string): Promise<IProductSummary> {
    const { data } = await http.get<IProductSummary>(`/products/${id}/summary`)
    return data
  },

  async getHistory(id: string): Promise<IProductHistoryEvent[]> {
    const { data } = await http.get<IProductHistoryEvent[]>(`/products/${id}/history`)
    return data
  },

  async import(file: File): Promise<IProductImportResult> {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await http.post<IProductImportResult>('/products/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  async export(filters: IProductFilters): Promise<Blob> {
    const { data } = await http.get<Blob>('/products/export', {
      params: filters,
      responseType: 'blob',
    })
    return data
  },

  async getPresentations(productId: string): Promise<IPresentation[]> {
    const { data } = await http.get<IPresentation[]>(`/products/${productId}/presentations`)
    return data
  },

  async createPresentation(productId: string, values: TPresentationFormValues): Promise<IPresentation> {
    const { data } = await http.post<IPresentation>(`/products/${productId}/presentations`, values)
    return data
  },

  async removePresentation(productId: string, presentationId: string): Promise<void> {
    await http.delete(`/products/${productId}/presentations/${presentationId}`)
  },

  async getImages(productId: string): Promise<IProductImage[]> {
    const { data } = await http.get<IProductImage[]>(`/products/${productId}/images`)
    return data
  },

  async createImage(productId: string, values: TProductImageFormValues): Promise<IProductImage> {
    const { data } = await http.post<IProductImage>(`/products/${productId}/images`, values)
    return data
  },

  async removeImage(productId: string, imageId: string): Promise<void> {
    await http.delete(`/products/${productId}/images/${imageId}`)
  },

  async markImageAsPrimary(productId: string, imageId: string): Promise<void> {
    await http.post(`/products/${productId}/images/${imageId}/primary`)
  },
}
